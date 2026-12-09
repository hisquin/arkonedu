import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft } from "lucide-react";
import { container, Eyebrow } from "@/components/site/Blocks";
import { EnquiryForm } from "@/components/site/EnquiryForm";

const title = "Register interest — Arkon School";
const description = "Join the interest list for Product Design or Product Development at Arkon School. No fee or commitment; we’ll contact you when programme details and applications are confirmed.";
type Search = { track?: "product-design" | "product-development" };
export const Route = createFileRoute("/apply")({
  validateSearch: (s: Record<string, unknown>): Search => s["track"] === "product-design" || s["track"] === "product-development" ? { track: s["track"] } : {},
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Apply,
});
function Apply() {
  const { track } = Route.useSearch();
  return <section className={`${container} py-8 md:py-12`}>
    <Link to="/courses" className="mb-7 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-redline"><ChevronLeft className="size-4" aria-hidden />Back to courses</Link>
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16"><div><Eyebrow>Take the next step</Eyebrow><h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Register interest</h1><p className="mt-5 max-w-md leading-relaxed text-muted-foreground">Choose a course and leave your name and email. We’ll contact you when programme dates and applications are confirmed.</p><div className="mt-6 max-w-md border-t pt-5 text-sm leading-relaxed"><p className="font-medium">Interest registration, not enrollment.</p><p className="mt-2 text-muted-foreground">Applications are not open yet. Joining the list is free, with no commitment and no place reserved.</p><Link to="/cohorts" className="mt-4 inline-block underline underline-offset-4 hover:text-redline">Check intake information</Link></div></div><div className="max-w-2xl"><EnquiryForm key={track ?? "undecided"} kind="interest" defaultTrack={track} /></div></div>
  </section>;
}
