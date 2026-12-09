import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { container, Eyebrow } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { Redline } from "@/components/site/Redline";
import bench from "@/assets/workbench.jpg";

const title = "About Arkon School — A School by ArkonMade, Kigali";
const description = "Arkon School is a product design and product development school by ArkonMade in Kigali, Rwanda. Discover our studio roots and practical learning approach.";
export const Route = createFileRoute("/about")({ head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: About });

function About() {
  return <>
    <section className={`${container} py-10 md:py-14`}><Eyebrow>About the school · Kigali, Rwanda</Eyebrow><h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Arkon School</h1><p className="mt-5 max-w-2xl text-xl leading-relaxed">A school by ArkonMade for people who want to design and build useful digital products.</p><img src={bench} alt="Paper wireframes and a laptop on a studio workbench" width={1600} height={1104} className="mt-8 h-60 w-full object-cover md:h-80" /><div data-reveal-group className="mt-10 grid gap-8 md:grid-cols-2"><div><h2 className="font-display text-3xl">Rooted in a working studio.</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">ArkonMade is a product design and development studio in Rwanda. Arkon School extends that practice into two disciplines: Product Design — UI/UX, and Product Development — software engineering, no-code/low-code and AI implementation.</p><Link to="/studio" className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-redline">Meet the studio <ArrowRight className="size-4" aria-hidden /></Link></div><div><h2 className="font-display text-3xl">Learn. Make. <Redline>Revise.</Redline></h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Learning centres on practical projects and constructive feedback. Research, prototype, test and improve your work — the same habits that shape useful products.</p><Link to="/approach" className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-redline">How we teach <ArrowRight className="size-4" aria-hidden /></Link></div></div></section>
    <section className="border-t bg-muted/50"><div className={`${container} flex flex-col justify-between gap-5 py-10 sm:flex-row sm:items-center`}><div><h2 className="font-display text-3xl">Work with the school</h2><p className="mt-2 max-w-xl text-sm text-muted-foreground">Questions or ideas for a partnership? We’d like to hear from you.</p></div><Button variant="outline" asChild><Link to="/contact" search={{ topic: "partnership" }}>Start a conversation <ArrowRight aria-hidden /></Link></Button></div></section>
  </>;
}