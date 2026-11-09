import { createFileRoute, Link } from "@tanstack/react-router";
import { container, Eyebrow } from "@/components/site/Blocks";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { cn } from "@/lib/utils";

const title = "Contact Arkon School — Kigali, Rwanda";
const description = "Questions about Arkon School, or interested in partnering with the school? Send us a message.";

type Search = { topic?: "partnership" };

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): Search => (s["topic"] === "partnership" ? { topic: "partnership" } : {}),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { topic } = Route.useSearch();
  const kind = topic === "partnership" ? "partnership" : "contact";
  const tab = (active: boolean) =>
    cn("border-b-2 pb-2 transition-colors", active ? "border-redline text-foreground" : "border-transparent text-muted-foreground hover:text-foreground");
  return (
    <section className={`${container} grid gap-16 py-14 md:grid-cols-12 md:py-24`}>
      <div className="md:col-span-4">
        <Eyebrow>Contact</Eyebrow>
        <h1 className="mt-6 font-display text-5xl leading-[0.95] md:text-7xl">Write to us.</h1>
        <p className="mt-10 text-muted-foreground">
          Arkon School is based in Kigali, Rwanda. Send a question about the school or the programmes, or tell us how
          you'd like to work together. We reply by email.
        </p>
        <p className="mt-6 text-sm text-muted-foreground">
          Want to be told when enrolment opens?{" "}
          <Link to="/apply" className="text-foreground underline underline-offset-4">Register interest</Link> instead.
        </p>
      </div>
      <div className="md:col-span-7 md:col-start-6">
        <div role="tablist" aria-label="Reason for contact" className="mb-12 flex gap-8 text-sm font-medium">
          <Link to="/contact" role="tab" aria-selected={kind === "contact"} className={tab(kind === "contact")}>
            General question
          </Link>
          <Link to="/contact" search={{ topic: "partnership" }} role="tab" aria-selected={kind === "partnership"} className={tab(kind === "partnership")}>
            Partnership
          </Link>
        </div>
        <EnquiryForm key={kind} kind={kind} />
      </div>
    </section>
  );
}
