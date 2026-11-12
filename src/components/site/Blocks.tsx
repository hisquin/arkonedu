import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export const container = "mx-auto w-full max-w-[1320px] px-5 md:px-10";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground", className)}>{children}</p>
  );
}

export function CtaBand({ title, body }: { title: ReactNode; body: string }) {
  return (
    <section className={cn(container, "py-10 md:py-12")}>
      <div className="grid gap-6 border-t pt-8 md:grid-cols-12">
        <h2 className="font-display text-3xl leading-tight md:col-span-7 md:text-4xl">{title}</h2>
        <div className="md:col-span-4 md:col-start-9 md:pt-3">
          <p className="text-lg text-muted-foreground">{body}</p>
          <Button asChild className="mt-5"><Link to="/apply">Register interest<ArrowRight aria-hidden /></Link></Button>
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
