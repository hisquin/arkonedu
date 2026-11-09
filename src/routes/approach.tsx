import { createFileRoute } from "@tanstack/react-router";
import { container, CtaBand, Eyebrow } from "@/components/site/Blocks";
import { MarginNote, Redline, Reveal } from "@/components/site/Redline";

const title = "How we teach — Arkon School";
const description =
  "Project-based learning, guided practice, mentorship and constructive critique. How Arkon School teaches product design and development.";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Approach,
});

const loop = [
  { v: "Brief", b: "Every stretch of learning starts with a problem worth solving, framed clearly enough to act on." },
  { v: "Make", b: "You build — a sketch, a prototype, a feature — with guided practice and a mentor close by." },
  { v: "Critique", b: "Your work is reviewed openly and specifically. What works, what doesn't, and why." },
  { v: "Revise", b: "You act on the notes. This is where most of the learning actually happens." },
  { v: "Ship", b: "Finished work is put in front of people and kept — it becomes part of what you can show." },
];

function Approach() {
  return (
    <>
      <section className={`${container} pt-14 md:pt-24`}>
        <Eyebrow>How we teach</Eyebrow>
        <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">
          The draft is <Redline mark="strike">finished</Redline> never the last one.
        </h1>
        <p className="mt-12 max-w-2xl text-xl leading-relaxed md:text-2xl">
          We teach through projects, guided practice, mentorship and constructive critique. You spend most of your time
          making things — and learning to make them better.
        </p>
      </section>

      <section className={`${container} py-24 md:py-36`}>
        <ol>
          {loop.map((s, i) => (
            <Reveal as="li" key={s.v} className="grid items-baseline gap-4 border-t py-8 last:border-b md:grid-cols-12">
              <span className="font-display text-lg text-muted-foreground md:col-span-1">{i + 1}</span>
              <h2 className="font-display text-5xl md:col-span-4 md:text-7xl">
                {s.v === "Critique" ? <span className="italic text-redline">{s.v}</span> : s.v}
              </h2>
              <p className="max-w-md text-lg text-muted-foreground md:col-span-5 md:col-start-7">{s.b}</p>
            </Reveal>
          ))}
        </ol>
        <MarginNote className="mt-6 md:text-right">…and then again, on the next project.</MarginNote>
      </section>

      <section className="bg-muted/50">
        <div className={`${container} grid gap-14 py-24 md:grid-cols-12 md:py-32`}>
          <h2 className="font-display text-4xl leading-tight md:col-span-5 md:text-5xl">What to expect from us — and what we'll expect from you</h2>
          <div className="grid gap-10 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            {[
              ["A serious environment", "Focused, respectful and demanding. We treat learners as practitioners in training."],
              ["Practical projects", "Real problems and working outcomes, not exercises that end in a quiz."],
              ["Feedback, often", "Regular, specific critique of your work from mentors and peers."],
              ["Professional standards", "Deadlines, documentation, clear communication — the habits product teams rely on."],
            ].map(([t, b]) => (
              <div key={t} className="border-t-2 border-foreground pt-4">
                <h3 className="font-display text-2xl">{t}</h3>
                <p className="mt-2 text-muted-foreground">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} py-24 md:py-32`}>
        <div className="grid gap-10 md:grid-cols-12">
          <p className="font-display text-3xl leading-snug md:col-span-8 md:text-5xl">
            We'd rather you graduate with five things that work than fifty slides about how things should work.
          </p>
        </div>
      </section>

      <CtaBand title="Learn the way products are really made." body="Register your interest and we'll be in touch as programme details are confirmed." />
    </>
  );
}
