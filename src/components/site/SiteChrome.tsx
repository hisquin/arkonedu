import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/product-design", label: "Product Design" },
  { to: "/product-development", label: "Product Development" },
  { to: "/approach", label: "How we teach" },
  { to: "/studio", label: "ArkonMade" },
  { to: "/contact", label: "Contact" },
] as const;

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span className="font-display text-2xl font-semibold leading-none">Arkon</span>
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em]">School</span>
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-10">
        <Link to="/" aria-label="Arkon School, home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "!text-foreground underline decoration-redline decoration-2 underline-offset-[6px]" }}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/apply"
            className="inline-flex items-center gap-1.5 bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-redline"
          >
            Register interest <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </nav>
        <button
          type="button"
          className="-mr-2 p-2 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-background px-5 pb-10 pt-6 lg:hidden"
        >
          {[...nav, { to: "/apply", label: "Register interest" } as const].map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              className="border-b py-4 font-display text-3xl"
              activeProps={{ className: "text-redline" }}
            >
              {n.label}
            </Link>
          ))}
          <p className="mt-auto pt-10 text-sm text-muted-foreground">A school by ArkonMade · Kigali, Rwanda</p>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10 md:py-24">
        <p className="max-w-4xl font-display text-4xl leading-[1.05] md:text-6xl">
          Learn by doing. Improve through feedback.{" "}
          <span className="italic text-redline">Build things that work.</span>
        </p>
        <div className="mt-16 grid gap-10 border-t border-background/20 pt-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Wordmark />
            <p className="mt-3 max-w-xs text-background/70">
              A product design and product development school by ArkonMade, based in Kigali, Rwanda.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-xs uppercase tracking-[0.2em] text-background/60">Disciplines</h2>
            <ul className="space-y-2">
              <li><Link to="/product-design" className="hover:text-redline">Product Design — UI/UX</Link></li>
              <li><Link to="/product-development" className="hover:text-redline">Product Development</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs uppercase tracking-[0.2em] text-background/60">School</h2>
            <ul className="space-y-2">
              <li><Link to="/approach" className="hover:text-redline">How we teach</Link></li>
              <li><Link to="/studio" className="hover:text-redline">ArkonMade studio</Link></li>
              <li><Link to="/apply" className="hover:text-redline">Register interest</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-xs uppercase tracking-[0.2em] text-background/60">Talk to us</h2>
            <ul className="space-y-2">
              <li><Link to="/contact" className="hover:text-redline">Send a message</Link></li>
              <li><Link to="/contact" search={{ topic: "partnership" }} className="hover:text-redline">Partner with the school</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-14 text-xs text-background/50">© {new Date().getFullYear()} ArkonMade. Kigali, Rwanda.</p>
      </div>
    </footer>
  );
}
