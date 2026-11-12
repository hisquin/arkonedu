import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { container, Eyebrow } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { Redline } from "@/components/site/Redline";

const title = "How we teach — Practical Learning at Arkon School";
const description = "Discover Arkon School’s practical learning approach: frame a problem, make, review, revise and share work. Explore Product Design and Product Development courses.";
export const Route = createFileRoute("/approach")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: Approach });
const loop = [
  { title: "Understand", body: "Start with a clear problem and the people you’re building for." },
  { title: "Make", body: "Turn your thinking into sketches, prototypes or working features." },
  { title: "Review", body: "Discuss what works, what doesn’t and what needs to change." },
  { title: "Revise", body: "Use feedback and testing to improve the next version." },
  { title: "Share", body: "Present the work and the decisions that shaped it." },
];
function Approach() {
  return <section className={`${container} py-10 md:py-14`}>
    <Eyebrow>How we teach</Eyebrow><h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight sm:text-5xl">Practical work.<br /><Redline>Thoughtful feedback.</Redline></h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">Learn through projects, guided practice and constructive critique. Build something, test your thinking, then make it better.</p>
    <ol className="mt-8">{loop.map((step, i) => <li key={step.title} className="grid gap-3 border-t py-5 last:border-b sm:grid-cols-[2rem_1fr_2fr]"><span className="text-sm text-muted-foreground">0{i + 1}</span><h2 className="font-display text-2xl">{step.title}</h2><p className="max-w-xl text-sm leading-relaxed text-muted-foreground">{step.body}</p></li>)}</ol>
    <div className="mt-10 grid gap-6 md:grid-cols-2"><div><h2 className="font-display text-2xl">A studio mindset</h2><p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">Clear communication, careful documentation, testing and revision are part of the work — not an afterthought.</p></div><div><h2 className="font-display text-2xl">Your next step</h2><p className="mt-3 text-muted-foreground">Explore the two learning paths and find the one that fits your interests.</p><Button asChild className="mt-5"><Link to="/courses">Explore courses <ArrowRight aria-hidden /></Link></Button></div></div>
  </section>;
}
