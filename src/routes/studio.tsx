import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { container, CtaBand, Eyebrow } from "@/components/site/Blocks";
import { Redline } from "@/components/site/Redline";
import bench from "@/assets/workbench.jpg";

const title = "ArkonMade and Arkon School — the studio behind the school";
const description =
  "Arkon School is run by ArkonMade, a product design and development studio in Rwanda. Learn how the studio shapes the school, and how to partner with us.";

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Studio,
});

function Studio() {
  return (
    <>
      <section className={`${container} pt-14 md:pt-24`}>
        <Eyebrow>ArkonMade</Eyebrow>
        <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">
          The school is an extension of the <Redline mark="underline">studio.</Redline>
        </h1>
      </section>

      <section className={`${container} grid gap-14 py-20 md:grid-cols-12 md:py-28`}>
        <div className="space-y-6 text-lg md:col-span-6 md:text-xl">
          <p>
            ArkonMade is a product design and development studio based in Rwanda. We design and build digital products
            — and Arkon School exists because we believe the craft should be taught by people who practise it.
          </p>
          <p className="text-muted-foreground">
            That shapes what we teach and how. The disciplines are the two we work in every day. The methods — research,
            prototyping, critique, testing, shipping — are the ones we rely on. And the standard is the one we hold
            ourselves to: does it work, for the people it's meant for?
          </p>
        </div>
        <img
          src={bench}
          alt="Wireframes, a pencil and a laptop on a studio workbench"
          width={1600}
          height={1104}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover md:col-span-5 md:col-start-8"
        />
      </section>

      <section className="grain bg-foreground text-background">
        <div className={`${container} relative grid gap-12 py-24 md:grid-cols-12 md:py-32`}>
          <div className="md:col-span-6">
            <h2 className="font-display text-4xl leading-tight md:text-6xl">Partner with Arkon School</h2>
            <p className="mt-6 max-w-lg text-lg text-background/75">
              If you're an organisation, company or institution interested in working with the school — on talent,
              projects, facilities or programmes — we'd like to hear what you have in mind.
            </p>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <Link
              to="/contact"
              search={{ topic: "partnership" }}
              className="group inline-flex items-center gap-3 bg-background px-6 py-4 font-medium text-foreground transition-colors hover:bg-redline hover:text-background"
            >
              Start a conversation <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title="Learn from a studio, not a syllabus." body="Register your interest in Product Design or Product Development." />
    </>
  );
}
