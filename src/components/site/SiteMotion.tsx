import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";

/**
 * Site-wide motion: Lenis smooth scrolling driven by GSAP's ticker, plus
 * ScrollTrigger reveals and parallax.
 *
 * Everything is client-only and lazy loaded. Content stays visible without
 * JavaScript: hidden starting states are set only after the scripts arrive and
 * only for elements that are still below the fold.
 */
export function SiteMotion() {
  const router = useRouter();

  useEffect(() => {
    // Scroll motion is a browser concern; skip it in the server bundle entirely.
    if (import.meta.env.SSR) return;

    let cancelled = false;
    let teardown = () => {};

    void (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let lenis: InstanceType<typeof Lenis> | null = null;
      const onTick = (time: number) => lenis?.raf(time * 1000);

      if (!reduceMotion) {
        lenis = new Lenis({
          autoRaf: false,
          duration: 1.05,
          smoothWheel: true,
          wheelMultiplier: 1,
        });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(onTick);
        gsap.ticker.lagSmoothing(0);
      }

      const handled = new WeakSet<Element>();

      /** Reveals elements that scroll into view. Above-the-fold items are skipped to avoid a flash. */
      const buildReveals = () => {
        if (reduceMotion) return;
        const fold = window.innerHeight * 0.9;

        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          if (handled.has(el)) return;
          handled.add(el);
          if (el.getBoundingClientRect().top < fold) return;
          gsap.fromTo(
            el,
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.9,
              delay: Number(el.dataset["revealDelay"] ?? 0),
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            },
          );
        });

        document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
          if (handled.has(group)) return;
          handled.add(group);
          const items = Array.from(group.children).filter(
            (child): child is HTMLElement => child instanceof HTMLElement,
          );
          if (!items.length || group.getBoundingClientRect().top < fold) return;
          gsap.fromTo(
            items,
            { y: 28, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.09,
              ease: "power3.out",
              scrollTrigger: { trigger: group, start: "top 85%", once: true },
            },
          );
        });
      };

      /** Slow drift on marked media while its section passes the viewport. */
      const buildParallax = () => {
        if (reduceMotion) return;
        document.querySelectorAll<HTMLElement>("[data-scroll-parallax]").forEach((el) => {
          if (handled.has(el)) return;
          handled.add(el);
          const amount = Number(el.dataset["scrollParallax"] ?? 6);
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section") ?? el,
                start: "top top",
                end: "bottom top",
                scrub: 0.5,
              },
            },
          );
        });
      };

      const refresh = () => {
        // Drop triggers whose elements a route change removed, then scan what is new.
        ScrollTrigger.getAll().forEach((trigger) => {
          const target = trigger.trigger;
          if (target instanceof Element && !target.isConnected) trigger.kill();
        });
        buildReveals();
        buildParallax();
        ScrollTrigger.refresh();
      };

      refresh();

      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);
      void document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => undefined);

      const unsubscribe = router.subscribe("onRendered", () => {
        window.requestAnimationFrame(refresh);
      });

      teardown = () => {
        unsubscribe();
        window.removeEventListener("load", onLoad);
        gsap.ticker.remove(onTick);
        lenis?.destroy();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        gsap.killTweensOf("[data-reveal], [data-reveal-group] > *, [data-scroll-parallax]");
      };
    })();

    return () => {
      cancelled = true;
      teardown();
    };
  }, [router]);

  return null;
}
