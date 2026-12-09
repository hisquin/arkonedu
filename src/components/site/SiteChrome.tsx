import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/cohorts", label: "Upcoming intakes" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Wordmark({ className }: { className?: string }) {
  return <span className={cn("inline-flex items-baseline gap-2", className)}><span className="font-display text-2xl font-semibold leading-none">Arkon</span><span className="text-[0.7rem] font-semibold uppercase">School</span></span>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); document.getElementById("menu-toggle")?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = previous; window.removeEventListener("keydown", onKey); };
  }, [open]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return <>
    <header className="sticky top-0 z-50 border-b bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-foreground focus:px-3 focus:py-2 focus:text-background">Skip to content</a>
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5 md:px-10">
        <Link to="/" aria-label="Arkon School, home" onClick={() => setOpen(false)}><Wordmark /></Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">{nav.map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="text-sm text-muted-foreground hover:text-redline" activeProps={{ className: "text-foreground underline decoration-redline decoration-2 underline-offset-8" }}>{n.label}</Link>)}</nav>
        <div className="flex items-center gap-2">
          <Button asChild className="hidden sm:inline-flex"><Link to="/apply" onClick={() => setOpen(false)}>Register interest <ArrowUpRight aria-hidden /></Link></Button>
          <Button id="menu-toggle" type="button" variant="ghost" size="icon" className="-mr-2 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
    </header>
    {open && <nav id="mobile-nav" aria-label="Mobile" data-lenis-prevent className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-background px-5 pb-8 pt-4 lg:hidden">{[...nav, { to: "/apply", label: "Register interest" } as const].map((n) => <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} onClick={() => setOpen(false)} className="border-b py-4 text-xl" activeProps={{ className: "underline decoration-redline underline-offset-8" }}>{n.label}</Link>)}<p className="mt-auto pt-8 text-sm text-muted-foreground">A school by ArkonMade · Kigali, Rwanda</p></nav>}
  </>;
}

export function SiteFooter() {
  return <footer className="border-t bg-foreground text-background"><div className="mx-auto max-w-[1320px] px-5 py-10 md:px-10"><div className="grid gap-8 text-sm sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]"><div><Wordmark /><p className="mt-3 max-w-xs leading-relaxed text-background/70">Product design and product development.<br />A school by ArkonMade, Kigali.</p></div><div><h2 className="mb-3 font-medium">Explore</h2><ul className="space-y-3"><li><Link to="/courses" className="text-background/70 hover:text-redline">Courses</Link></li><li><Link to="/cohorts" className="text-background/70 hover:text-redline">Upcoming intakes</Link></li><li><Link to="/apply" className="text-background/70 hover:text-redline">Register interest</Link></li></ul></div><div><h2 className="mb-3 font-medium">The school</h2><ul className="space-y-3"><li><Link to="/about" className="text-background/70 hover:text-redline">About us</Link></li><li><Link to="/approach" className="text-background/70 hover:text-redline">How we teach</Link></li><li><Link to="/studio" className="text-background/70 hover:text-redline">ArkonMade</Link></li></ul></div><div><h2 className="mb-3 font-medium">Get in touch</h2><ul className="space-y-3"><li><Link to="/contact" className="text-background/70 hover:text-redline">Contact</Link></li><li><Link to="/contact" search={{ topic: "partnership" }} className="text-background/70 hover:text-redline">Partnerships</Link></li><li><Link to="/privacy" className="text-background/70 hover:text-redline">Privacy</Link></li></ul></div></div><p className="mt-8 border-t border-background/20 pt-5 text-xs text-background/60">© {new Date().getFullYear()} ArkonMade · Kigali, Rwanda</p></div></footer>;
}
