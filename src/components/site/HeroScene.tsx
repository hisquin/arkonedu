import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const PAPER = 0xf4efe6;
const REDLINE = 0xc2492f;

/**
 * A small Three.js scene for the home hero: a paper-toned wireframe shell, a
 * redline core and two orbit rings. Loaded on the client only, paused when
 * off screen or in a hidden tab, and still for reduced-motion visitors.
 */
export function HeroScene({ className }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || import.meta.env.SSR) return;

    let cancelled = false;
    let dispose = () => {};

    const load = () => {
      // The scene is hidden below the md breakpoint; do not download Three.js for it.
      if (!host.clientWidth || !host.clientHeight) return;

      void (async () => {
        const THREE = await import("three");
        if (cancelled) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "low-power",
          });
        } catch {
          // No WebGL: the hero keeps its background image only.
          return;
        }

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
        camera.position.set(0, 0, 4.8);

        renderer.setClearColor(0x000000, 0);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.domElement.style.display = "block";
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        host.appendChild(renderer.domElement);

        const group = new THREE.Group();
        scene.add(group);

        const shell = new THREE.Mesh(
          new THREE.IcosahedronGeometry(1.42, 1),
          new THREE.MeshBasicMaterial({
            color: PAPER,
            wireframe: true,
            transparent: true,
            opacity: 0.32,
          }),
        );
        group.add(shell);

        const core = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.54, 0),
          new THREE.MeshBasicMaterial({
            color: REDLINE,
            wireframe: true,
            transparent: true,
            opacity: 0.95,
          }),
        );
        group.add(core);

        const ringGeometry = new THREE.TorusGeometry(2.02, 0.004, 4, 160);
        const ringMaterial = new THREE.MeshBasicMaterial({
          color: PAPER,
          transparent: true,
          opacity: 0.3,
        });
        const ringA = new THREE.Mesh(ringGeometry, ringMaterial);
        ringA.rotation.set(1.15, 0.2, 0);
        const ringB = new THREE.Mesh(ringGeometry, ringMaterial);
        ringB.rotation.set(0.35, -0.9, 0.6);
        group.add(ringA, ringB);

        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.038, 12, 12),
          new THREE.MeshBasicMaterial({ color: REDLINE }),
        );
        dot.position.set(2.02, 0, 0);
        ringA.add(dot);

        const resize = () => {
          const width = host.clientWidth || 1;
          const height = host.clientHeight || 1;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
        };
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);
        resize();

        const pointer = { x: 0, y: 0 };
        const target = { x: 0, y: 0 };
        const onPointerMove = (event: PointerEvent) => {
          target.x = (event.clientX / window.innerWidth - 0.5) * 2;
          target.y = (event.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener("pointermove", onPointerMove, { passive: true });

        const clock = new THREE.Clock();
        let frame = 0;
        let onScreen = true;
        let tabVisible = !document.hidden;

        const tick = () => {
          frame = 0;
          if (!onScreen || !tabVisible) return;

          const delta = Math.min(clock.getDelta(), 0.05);
          const time = clock.elapsedTime;

          pointer.x += (target.x - pointer.x) * 0.06;
          pointer.y += (target.y - pointer.y) * 0.06;

          group.rotation.y += delta * 0.16;
          group.rotation.x = Math.sin(time * 0.28) * 0.1 - pointer.y * 0.16;
          group.rotation.z = pointer.x * 0.12;
          group.position.y = Math.sin(time * 0.6) * 0.05;
          core.rotation.y -= delta * 0.5;
          core.rotation.x += delta * 0.2;
          ringA.rotation.z += delta * 0.06;
          ringB.rotation.y += delta * 0.04;

          renderer.render(scene, camera);
          frame = window.requestAnimationFrame(tick);
        };

        const start = () => {
          if (reduceMotion || frame) return;
          clock.getDelta();
          frame = window.requestAnimationFrame(tick);
        };
        const stop = () => {
          if (frame) window.cancelAnimationFrame(frame);
          frame = 0;
        };

        const intersectionObserver = new IntersectionObserver(
          (entries) => {
            onScreen = entries.some((entry) => entry.isIntersecting);
            if (onScreen && tabVisible) start();
            else stop();
          },
          { threshold: 0 },
        );
        intersectionObserver.observe(host);

        const onVisibilityChange = () => {
          tabVisible = !document.hidden;
          if (tabVisible && onScreen) start();
          else stop();
        };
        document.addEventListener("visibilitychange", onVisibilityChange);

        renderer.render(scene, camera);
        if (!reduceMotion) start();

        dispose = () => {
          stop();
          intersectionObserver.disconnect();
          resizeObserver.disconnect();
          document.removeEventListener("visibilitychange", onVisibilityChange);
          window.removeEventListener("pointermove", onPointerMove);
          scene.traverse((object) => {
            if (object instanceof THREE.Mesh) {
              object.geometry.dispose();
              const materials = Array.isArray(object.material)
                ? object.material
                : [object.material];
              materials.forEach((material) => material.dispose());
            }
          });
          renderer.dispose();
          renderer.domElement.remove();
        };
      })();
    };

    // Let the page settle before the extra Three.js chunk is requested.
    const timer = window.setTimeout(load, 200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      dispose();
    };
  }, []);

  return <div ref={hostRef} className={cn("h-full w-full", className)} aria-hidden="true" />;
}
