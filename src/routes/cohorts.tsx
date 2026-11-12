import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, ArrowRight } from "lucide-react";
import { container, Eyebrow } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { courses } from "@/lib/courses";

const title = "Cohorts & Upcoming Intakes — Arkon School";
const description = "Check the latest intake information for Product Design and Product Development at Arkon School. No cohorts have been announced; register your interest for updates.";
export const Route = createFileRoute("/cohorts")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Cohorts,
});

function Cohorts() {
  return <section className={`${container} py-10 md:py-14`}>
    <Eyebrow>Upcoming intakes</Eyebrow>
    <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Cohorts & intakes</h1>
    <div className="mt-8 flex items-start gap-4 border-y py-6"><CalendarDays className="mt-1 size-6 shrink-0 text-muted-foreground" aria-hidden /><div><h2 className="font-display text-2xl">No intakes announced yet.</h2><p className="mt-2 max-w-2xl text-muted-foreground">Applications are not open. Start dates, duration, schedule, format, entry requirements and fees will be published once confirmed.</p></div></div>
    <div className="mt-8">{courses.map((course) => <article key={course.slug} className="flex flex-col justify-between gap-6 border-b py-6 sm:flex-row sm:items-center"><div><h2 className="font-display text-3xl">{course.name}</h2><p className="mt-1 text-sm text-muted-foreground">{course.scope}</p><p className="mt-4 text-sm">Next intake: <span className="text-muted-foreground">not announced</span></p></div><div className="flex flex-wrap items-center gap-4"><Link to={`/${course.slug}`} className="text-sm font-medium underline underline-offset-4 hover:text-redline">Course details</Link><Button asChild><Link to="/apply" search={{ track: course.slug }}>Register interest <ArrowRight aria-hidden /></Link></Button></div></article>)}</div>
    <div className="mt-10 max-w-xl"><h2 className="font-display text-2xl">What happens next?</h2><p className="mt-3 leading-relaxed text-muted-foreground">Register your interest in a course. We’ll contact you by email when application details are confirmed. Joining the interest list is free and does not reserve a place or enroll you.</p></div>
  </section>;
}