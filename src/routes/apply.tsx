import { createFileRoute } from "@tanstack/react-router";
import { container, Eyebrow } from "@/components/site/Blocks";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { MarginNote, Redline } from "@/components/site/Redline";

const title = "Register interest — Arkon School";
const description =
  "Register your interest in Product Design or Product Development at Arkon School. We'll contact you when programme dates are confirmed.";

type Search = { track?: "product-design" | "product-development" };

export const Route = createFileRoute("/apply")({
  validateSearch: (s: Record<string, unknown>): Search =>
    s["track"] === "product-design" || s["track"] === "product-development" ? { track: s["track"] } : {},
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Apply,
});

function Apply() {
  const { track } = Route.useSearch();
  return (
    <section className={`${container} grid gap-16 py-14 md:grid-cols-12 md:py-24`}>
      <div className="md:col-span-4">
        <Eyebrow>Register interest</Eyebrow>
        <h1 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl">
          Start <Redline mark="underline">here.</Redline>
        </h1>
        <div className="mt-10 space-y-6 text-muted-foreground">
          <p>
            Applications aren't open yet. Programme dates, format and fees are still being confirmed, and we won't
            publish them until they are.
          </p>
          <p>Register now and we'll contact you by email as soon as the application process opens.</p>
        </div>
        <MarginNote className="mt-10">No fee, no commitment — just your name on the list.</MarginNote>
      </div>
      <div className="md:col-span-7 md:col-start-6">
        <EnquiryForm kind="interest" defaultTrack={track} />
      </div>
    </section>
  );
}
