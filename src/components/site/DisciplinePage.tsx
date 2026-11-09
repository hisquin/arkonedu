import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { container, CtaBand, Eyebrow, PendingNote } from "./Blocks";
import { MarginNote, Redline, Reveal } from "./Redline";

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
  return (
    <>
      <section className={`${container} pt-14 md:pt-24`}>
        <Eyebrow>Discipline — {d.scope}</Eyebrow>
        <h1 className="mt-6 max-w-[15ch] font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">
          {d.headline[0]} <Redline mark="circle" note={d.note}>{d.headline[1]}</Redline> {d.headline[2]}
        </h1>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <p className="text-xl leading-relaxed md:col-span-6 md:text-2xl">{d.intro}</p>
          <div className="md:col-span-4 md:col-start-9">
            <PendingNote>
              Duration, schedule, fees and start dates will be published here once confirmed.{" "}
              <Link to="/apply" search={{}} className="font-medium text-foreground underline underline-offset-4">
                Register interest
              </Link>{" "}
              to be told first.
            </PendingNote>
          </div>
        </div>
      </section>

      <figure className="mt-20 md:mt-28">
        <img
          src={d.image.src}
          alt={d.image.alt}
          width={d.image.w}
          height={d.image.h}
          className="h-[52vh] max-h-[640px] w-full object-cover md:h-[72vh]"
        />
      </figure>

      <section className={`${container} py-24 md:py-32`}>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-4xl leading-tight md:text-5xl">What you'll learn to do</h2>
            <MarginNote className="mt-6 max-w-xs">Every topic is practised on a project, then reviewed.</MarginNote>
          </div>
          <ol className="md:col-span-7 md:col-start-6">
            {d.areas.map((a, i) => (
              <Reveal as="li" key={a.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t py-7 last:border-b">
                <span className="font-display text-xl text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl">{a.title}</h3>
                  <p className="mt-2 max-w-xl text-muted-foreground">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="grain bg-foreground text-background">
        <div className={`${container} relative grid gap-14 py-24 md:grid-cols-2 md:py-32`}>
          <div>
            <h2 className="font-display text-4xl leading-tight md:text-5xl">
              You leave with work you can <span className="italic text-redline">show</span>, not just a certificate.
            </h2>
          </div>
          <ul className="space-y-5 text-lg">
            {d.outcomes.map((o) => (
              <li key={o} className="flex gap-4 border-b border-background/15 pb-5">
                <span aria-hidden className="mt-3 h-px w-6 shrink-0 bg-redline" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${container} py-24 md:py-32`}>
        <div className="grid gap-12 md:grid-cols-12">
          <h2 className="font-display text-4xl md:col-span-5 md:text-5xl">This suits you if…</h2>
          <ul className="space-y-4 text-xl md:col-span-6 md:col-start-7">
            {d.suits.map((s) => (
              <li key={s} className="border-t pt-4">{s}</li>
            ))}
          </ul>
        </div>
        <Link
          to={d.other.to}
          className="group mt-20 flex items-center justify-between border-y py-8 font-display text-3xl transition-colors hover:text-redline md:text-5xl"
        >
          <span>
            <span className="block font-sans text-xs uppercase tracking-[0.24em] text-muted-foreground">The other discipline</span>
            {d.other.label}
          </span>
          <ArrowRight className="size-8 transition-transform group-hover:translate-x-2" aria-hidden />
        </Link>
      </section>

      <CtaBand
        title={<>Interested in {d.name}?</>}
        body="Leave your details. We'll contact you when programme dates and the application process are confirmed."
      />
    </>
  );
}
