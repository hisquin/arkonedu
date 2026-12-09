import { createFileRoute, Link } from "@tanstack/react-router";
import { container, Eyebrow } from "@/components/site/Blocks";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { Button } from "@/components/ui/button";

const title = "Contact Arkon School — Questions & Partnerships";
const description = "Ask Arkon School about courses and upcoming intakes, or discuss a partnership. Send a message to our team in Kigali, Rwanda.";
type Search = { topic?: "partnership" };
export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): Search => s["topic"] === "partnership" ? { topic: "partnership" } : {},
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Contact,
});
function Contact() {
  const { topic } = Route.useSearch();
  const kind = topic === "partnership" ? "partnership" : "contact";
  return <section className={`${container} grid gap-8 py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 md:py-14`}>
    <div><Eyebrow>Kigali, Rwanda</Eyebrow><h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Contact the school</h1><p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Ask about a course, an upcoming intake, or working with the school. We’ll reply by email.</p><p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">Want to know when applications open? <Link to="/apply" className="font-medium text-foreground underline underline-offset-4 hover:text-redline">Register your interest</Link>.</p></div>
    <div className="max-w-2xl"><nav aria-label="Reason for contact" className="mb-7 flex flex-wrap gap-2"><Button variant={kind === "contact" ? "default" : "outline"} asChild><Link to="/contact" aria-current={kind === "contact" ? "page" : undefined}>General question</Link></Button><Button variant={kind === "partnership" ? "default" : "outline"} asChild><Link to="/contact" search={{ topic: "partnership" }} aria-current={kind === "partnership" ? "page" : undefined}>Partnership</Link></Button></nav><EnquiryForm key={kind} kind={kind} /></div>
  </section>;
}
