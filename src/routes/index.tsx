import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { container, CtaBand, Eyebrow } from "@/components/site/Blocks";
import { MarginNote, Redline, Reveal } from "@/components/site/Redline";
import bench from "@/assets/workbench.jpg";
import wall from "@/assets/design-wall.jpg";

const title = "Arkon School — Product Design & Product Development in Kigali";
const description =
  "A practical school by ArkonMade for Product Design (UI/UX) and Product Development: software engineering, no-code/low-code and AI implementation. Kigali, Rwanda.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* Opening */}
      <section className={`${container} pt-12 md:pt-20`}>
        <div className="flex items-center justify-between">
          <Eyebrow>A school by ArkonMade · Kigali</Eyebrow>
          <Eyebrow className="hidden md:block">Design · Development</Eyebrow>
        </div>
        <h1 className="mt-10 font-display text-[clamp(3.2rem,10.5vw,10rem)] font-normal leading-[0.88]">
          Make things
          <br />
          that <Redline mark="circle" note="— the whole point">work.</Redline>
        </h1>
        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <p className="text-xl leading-relaxed md:col-span-5 md:text-2xl">
            Arkon School teaches two disciplines — Product Design and Product Development — to people who want to turn
            real problems into useful, well-made digital products.
          </p>
          <nav aria-label="Disciplines" className="md:col-span-6 md:col-start-7">
            {[
              { to: "/product-design" as const, n: "Product Design", s: "UI/UX Design" },
              { to: "/product-development" as const, n: "Product Development", s: "Software Engineering · No-Code/Low-Code · AI Implementation" },
            ].map((x) => (
              <Link
                key={x.to}
                to={x.to}
                className="group flex items-end justify-between gap-6 border-t py-6 last:border-b"
              >
                <span>
                  <span className="block font-display text-3xl transition-colors group-hover:text-redline md:text-4xl">{x.n}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{x.s}</span>
                </span>
                <ArrowRight className="mb-2 size-6 shrink-0 transition-transform group-hover:translate-x-1.5" aria-hidden />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <figure className="mt-16 md:mt-24 md:pl-[8vw]">
        <img
          src={bench}
          alt="A workshop table with paper wireframes for a mobile app, a pencil and a laptop showing code"
          width={1600}
          height={1104}
          fetchPriority="high"
          className="h-[56vh] max-h-[760px] w-full object-cover md:h-[80vh]"
        />
        <figcaption className={`${container} md:px-0`}>
          <MarginNote className="mt-4">Paper first. Then pixels. Then code.</MarginNote>
        </figcaption>
      </figure>

      {/* Philosophy */}
      <section className={`${container} py-28 md:py-44`}>
        <Eyebrow>How we work</Eyebrow>
        <div className="mt-10 space-y-2 font-display text-[clamp(2.2rem,5.6vw,5.2rem)] leading-[1.02]">
          <Reveal as="p">
            <Redline mark="underline">Learn</Redline> by doing.
          </Reveal>
          <Reveal as="p">
            Improve through <Redline mark="circle">feedback.</Redline>
          </Reveal>
          <Reveal as="p">
            Build things that <span className="italic text-redline">work.</span>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <p className="text-lg text-muted-foreground md:col-span-5 md:col-start-6">
            Lectures have a place, but they aren't the centre. Here you learn by making something, showing it,
            hearing exactly what isn't working, and making it better. That loop — repeated until it becomes habit — is
            what separates people who know about products from people who can build them.
          </p>
          <div className="md:col-span-2 md:col-start-11">
            <Link to="/approach" className="inline-flex items-center gap-2 font-medium underline decoration-redline decoration-2 underline-offset-[6px] hover:text-redline">
              How we teach <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* The redline: critique as identity */}
      <section className="border-y bg-muted/50">
        <div className={`${container} grid items-center gap-16 py-24 md:grid-cols-12 md:py-32`}>
          <div className="md:col-span-5">
            <h2 className="font-display text-4xl leading-[1.05] md:text-6xl">Every piece of work comes back marked.</h2>
            <p className="mt-6 text-lg text-muted-foreground">
              The red line is how a studio talks: specific, honest notes on what to change and why. It's not a grade. It's
              the next draft.
            </p>
          </div>
          <CritiqueSpecimen />
        </div>
      </section>

      {/* Studio connection */}
      <section className="grain bg-foreground text-background">
        <div className={`${container} relative grid gap-14 py-24 md:grid-cols-12 md:py-36`}>
          <div className="md:col-span-6">
            <Eyebrow className="text-background/60">Where the school comes from</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-[1.04] md:text-6xl">
              A school that grew out of a <span className="italic text-redline">working studio.</span>
            </h2>
            <p className="mt-8 max-w-lg text-lg text-background/75">
              Arkon School is run by ArkonMade, a product design and development studio in Rwanda. We teach the way we
              work — the same tools, the same standards, the same expectation that what you make has to hold up when
              people use it.
            </p>
            <Link to="/studio" className="mt-10 inline-flex items-center gap-2 font-medium underline decoration-redline decoration-2 underline-offset-[6px] hover:text-redline">
              About ArkonMade <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <img
            src={wall}
            alt="Printed interface designs pinned to a cork wall during a design review"
            width={1200}
            height={1504}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover md:col-span-5 md:col-start-8"
          />
        </div>
      </section>

      {/* Who it's for */}
      <section className={`${container} py-24 md:py-36`}>
        <div className="grid gap-12 md:grid-cols-12">
          <h2 className="font-display text-4xl md:col-span-4 md:text-5xl">Who it's for</h2>
          <dl className="md:col-span-7 md:col-start-6">
            {[
              ["Aspiring designers and developers", "Starting out, and wanting to learn properly from the beginning."],
              ["Graduates", "With a degree, but without the practical portfolio that product work asks for."],
              ["Career switchers", "Moving into product work from another field, and needing structure to do it."],
              ["Emerging practitioners", "Already building, and ready for sharper process and honest critique."],
            ].map(([t, b]) => (
              <Reveal key={t} className="grid gap-2 border-t py-6 last:border-b md:grid-cols-2 md:gap-8">
                <dt className="font-display text-2xl">{t}</dt>
                <dd className="text-muted-foreground">{b}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Work */}
      <section className={`${container}`}>
        <div className="grid gap-8 border-t pt-12 md:grid-cols-12">
          <Eyebrow className="md:col-span-3">Learner work</Eyebrow>
          <div className="md:col-span-8 md:col-start-5">
            <p className="font-display text-3xl leading-tight md:text-4xl">
              This is where learners' projects will be shown — the work itself, with the reasoning behind it.
            </p>
            <p className="mt-4 text-muted-foreground">
              We'll publish it as it's completed, rather than fill the space with examples that aren't ours.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Want a place when <span className="italic">enrolment opens?</span>
          </>
        }
        body="Programme dates, format and fees are being finalised. Register your interest and we'll contact you first."
      />
    </>
  );
}

/** A small, honest specimen: a sign-up screen with critique notes. */
function CritiqueSpecimen() {
  const notes = [
    { top: "14%", text: "Say what this is for — 'Welcome' tells me nothing." },
    { top: "46%", text: "Why ask for a phone number before I've seen the product?" },
    { top: "78%", text: "Contrast too low. Test outdoors, on a real phone." },
  ];
  return (
    <figure className="relative md:col-span-6 md:col-start-7" aria-label="Example of a design critique on a sign-up screen">
      <div className="grid grid-cols-[minmax(0,15rem)_1fr] gap-6">
        <div className="relative border bg-card p-5 shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--ink)_40%,transparent)]">
          <div className="mb-8 h-2 w-10 bg-foreground/80" />
          <p className="font-display text-2xl">
            <Redline mark="strike">Welcome</Redline>
          </p>
          <div className="mt-6 space-y-3">
            {["Full name", "Email"].map((l) => (
              <div key={l} className="border-b border-foreground/30 pb-1 text-xs text-muted-foreground">{l}</div>
            ))}
            <div className="relative border-b border-foreground/30 pb-1 text-xs text-muted-foreground">
              <Redline mark="circle">Phone number</Redline>
            </div>
          </div>
          <div className="mt-8 bg-foreground/15 py-2 text-center text-xs text-foreground/40">
            <Redline mark="underline">Continue</Redline>
          </div>
        </div>
        <ol className="relative">
          {notes.map((n, i) => (
            <li key={i} className="absolute left-0 right-0 flex gap-2" style={{ top: n.top }}>
              <span className="font-display text-sm italic text-redline">{i + 1}.</span>
              <MarginNote className="text-base">{n.text}</MarginNote>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
