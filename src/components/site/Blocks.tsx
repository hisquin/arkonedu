import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const container = "mx-auto w-full max-w-[1320px] px-5 md:px-10";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground", className)}>{children}</p>
  );
}

export function CtaBand({ title, body }: { title: ReactNode; body: string }) {
  return (
    <section className={cn(container, "py-24 md:py-36")}>
      <div className="grid gap-10 border-t pt-12 md:grid-cols-12">
        <h2 className="font-display text-4xl leading-[1.02] md:col-span-7 md:text-6xl">{title}</h2>
        <div className="md:col-span-4 md:col-start-9 md:pt-3">
          <p className="text-lg text-muted-foreground">{body}</p>
          <Link
            to="/apply"
            className="group mt-8 inline-flex items-center gap-3 bg-foreground px-6 py-4 font-medium text-background transition-colors hover:bg-redline"
          >
            Register interest
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Honest note for programme details that aren't confirmed yet. */
export function PendingNote({ children }: { children: ReactNode }) {
  return (
    <aside className="border-l-2 border-redline bg-muted/60 px-5 py-4 text-sm text-muted-foreground">{children}</aside>
  );
}
