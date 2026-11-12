import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { container, Eyebrow } from "./Blocks";
import { Button } from "@/components/ui/button";

export type Discipline = {
  slug: "product-design" | "product-development";
  name: string;
  scope: string;
  headline: [string, string, string];
  note: string;
  intro: string;
  image: { src: string; alt: string; w: number; h: number };
  areas: { title: string; body: string }[];
  outcomes: string[];
  suits: string[];
  other: { to: "/product-design" | "/product-development"; label: string };
};

export function DisciplinePage({ d }: { d: Discipline }) {
  return <section className={`${container} py-8 md:py-12`}>
    <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2 text-sm text-muted-foreground"><Link to="/courses" className="hover:text-redline">Courses</Link><ChevronRight className="size-3" aria-hidden /><span aria-current="page">{d.name}</span></nav>
    <Eyebrow>{d.scope}</Eyebrow>
    <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">{d.name}</h1>
    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{d.intro}</p>
    <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">
        <img src={d.image.src} alt={d.image.alt} width={d.image.w} height={d.image.h} className="h-56 w-full object-cover sm:h-72" />
        <section className="mt-8" aria-labelledby="learn-title"><h2 id="learn-title" className="font-display text-3xl">What you’ll learn</h2><ol className="mt-4">{d.areas.map((a, i) => <li key={a.title} className="grid grid-cols-[2rem_1fr] gap-3 border-b py-4"><span className="pt-1 text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span><div><h3 className="text-base font-semibold">{a.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.body}</p></div></li>)}</ol></section>
        <section className="mt-8"><h2 className="font-display text-3xl">The work you’ll develop</h2><ul className="mt-4 space-y-3">{d.outcomes.map((outcome) => <li key={outcome} className="flex gap-3 text-sm leading-relaxed"><ArrowRight className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />{outcome}</li>)}</ul></section>
        <section className="mt-8"><h2 className="font-display text-3xl">Who it’s for</h2><ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">{d.suits.map((s) => <li key={s}>{s}</li>)}</ul></section>
      </div>
      <aside className="order-first border-y py-6 lg:sticky lg:top-24 lg:order-none" aria-label="Programme information">
        <h2 className="font-display text-2xl">Programme at a glance</h2>
        <dl className="mt-4 text-sm">{[["Enrollment", "Interest registration only"], ["Next intake", "Not announced"], ["Duration", "To be confirmed"], ["Schedule", "To be confirmed"], ["Learning format", "To be confirmed"], ["Fees", "To be confirmed"], ["Entry requirements", "To be confirmed"]].map(([label, value]) => <div key={label} className="flex justify-between gap-4 border-b py-3"><dt className="text-muted-foreground">{label}</dt><dd className="text-right">{value}</dd></div>)}</dl>
        <Button asChild className="mt-5 w-full"><Link to="/apply" search={{ track: d.slug }}>Register interest <ArrowRight aria-hidden /></Link></Button>
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Free, with no commitment. Applications are not yet open.</p>
        <Link to="/cohorts" className="mt-5 inline-flex items-center gap-2 text-sm underline underline-offset-4 hover:text-redline">Intake information <ArrowRight className="size-4" aria-hidden /></Link>
      </aside>
    </div>
    <div className="mt-10 flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"><p className="text-sm text-muted-foreground">Considering a different path?</p><div className="flex flex-wrap gap-5"><Link to={d.other.to} className="inline-flex items-center gap-2 text-sm font-medium hover:text-redline">{d.other.label}<ArrowRight className="size-4" aria-hidden /></Link><Link to="/courses" className="text-sm underline underline-offset-4 hover:text-redline">Compare courses</Link></div></div>
  </section>;
}
