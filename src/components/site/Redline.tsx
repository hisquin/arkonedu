import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Adds `is-drawn` once the element enters the viewport. */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

const marks = {
  circle:
    "M8 30 C 6 12, 60 3, 120 5 C 180 7, 196 20, 192 34 C 188 50, 120 58, 64 54 C 22 51, 2 42, 12 22 C 18 12, 40 7, 56 6",
  underline: "M3 10 C 40 4, 90 3, 140 6 C 160 7, 180 9, 197 6",
  strike: "M2 14 C 50 10, 120 9, 198 12",
} as const;

type Mark = keyof typeof marks;

/** Wraps words with a hand-drawn redline: the school's critique mark. */
export function Redline({
  children,
  mark = "underline",
  className,
  note,
}: {
  children: ReactNode;
  mark?: Mark;
  className?: string;
  note?: string;
}) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const isCircle = mark === "circle";
  return (
    <span ref={ref} className={cn("relative inline-block", seen && "is-drawn", className)}>
      <span className={cn("relative", mark === "strike" && "text-muted-foreground")}>{children}</span>
      <svg
        aria-hidden="true"
        viewBox={isCircle ? "0 0 200 60" : "0 0 200 20"}
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute overflow-visible text-redline",
          isCircle && "-inset-x-[8%] -inset-y-[18%] h-[136%] w-[116%]",
          mark === "underline" && "-bottom-[0.12em] left-0 h-[0.3em] w-full",
          mark === "strike" && "left-0 top-[42%] h-[0.3em] w-full",
        )}
      >
        <path
          d={marks[mark]}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={isCircle ? 2.2 : 3}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="redline-path"
        />
      </svg>
      {note && (
        <span
          aria-hidden="true"
          className="absolute bottom-[0.3em] left-full ml-6 hidden whitespace-nowrap font-display text-base italic tracking-normal text-redline md:block"
          style={{ fontVariationSettings: '"opsz" 14' }}
        >
          {note}
        </span>
      )}
    </span>
  );
}

/** Fades content up when it scrolls into view (disabled for reduced motion). */
export function Reveal({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "li" | "p";
}) {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={cn("reveal", seen && "is-drawn", className)}>
      {children}
    </Tag>
  );
}

/** A margin note in the critique hand. */
export function MarginNote({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn("font-display text-lg italic leading-snug tracking-normal text-redline", className)}
      style={{ fontVariationSettings: '"opsz" 14' }}
    >
      {children}
    </p>
  );
}
