import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, X, ArrowRight } from "lucide-react";
import { container, Eyebrow } from "@/components/site/Blocks";
import { CourseCard } from "@/components/site/CourseCard";
import { Button } from "@/components/ui/button";
import { filterCourses, type CourseFilter } from "@/lib/courses";

type SearchState = { q?: string; track?: CourseFilter };
const title = "Courses — Product Design & Development | Arkon School";
const description = "Explore and compare Arkon School’s two learning paths: Product Design (UI/UX) and Product Development. Check programme information and register your interest.";

export const Route = createFileRoute("/courses")({
  validateSearch: (s: Record<string, unknown>): SearchState => ({
    ...(typeof s["q"] === "string" && s["q"].trim() ? { q: s["q"].slice(0, 100) } : {}),
    ...(s["track"] === "product-design" || s["track"] === "product-development" ? { track: s["track"] } : {}),
  }),
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Courses,
});

function Courses() {
  const { q = "", track = "all" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const results = filterCourses(q, track);
  const clear = () => navigate({ search: {}, replace: true, resetScroll: false });
  const updateSearch = (next: { q?: string | undefined; track?: CourseFilter | undefined }) =>
    navigate({
      search: { ...(next.q ? { q: next.q } : {}), ...(next.track ? { track: next.track } : {}) },
      replace: true,
      resetScroll: false,
    });
  return (
    <section className={`${container} py-10 md:py-14`}>
      <Eyebrow>Our courses</Eyebrow>
      <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Find your learning path.</h1>
      <p className="mt-4 max-w-xl text-muted-foreground">Two disciplines. Practical projects. Choose what you want to design or build.</p>
      <div className="mt-8 flex flex-col justify-between gap-4 border-y py-4 sm:flex-row sm:items-end">
        <div className="relative w-full sm:max-w-sm">
          <label htmlFor="course-search" className="mb-2 block text-sm font-medium">Search courses</label>
          <Search className="absolute bottom-3.5 left-3 size-4 text-muted-foreground" aria-hidden />
          <input id="course-search" type="search" value={q} placeholder="Course or topic" maxLength={100} onChange={(e) => updateSearch({ q: e.target.value, track: track === "all" ? undefined : track })} className="h-11 w-full rounded-md border border-input bg-card pl-10 pr-10 text-sm" />
          {q && <Button variant="ghost" size="icon" aria-label="Clear search" className="absolute bottom-0 right-0" onClick={() => updateSearch({ track: track === "all" ? undefined : track })}><X aria-hidden /></Button>}
        </div>
        <div className="w-full sm:w-64">
          <label htmlFor="course-filter" className="mb-2 block text-sm font-medium">Learning track</label>
          <select id="course-filter" value={track} onChange={(e) => updateSearch({ q, track: e.target.value === "all" ? undefined : (e.target.value as CourseFilter) })} className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm">
            <option value="all">All courses</option><option value="product-design">Product Design</option><option value="product-development">Product Development</option>
          </select>
        </div>
      </div>
      <p role="status" aria-live="polite" className="my-5 text-sm text-muted-foreground">{results.length} {results.length === 1 ? "course" : "courses"}</p>
      {results.length ? <div className="grid gap-6 md:grid-cols-2">{results.map((course) => <CourseCard key={course.slug} course={course} />)}</div> : <div className="border-b py-12 text-center"><h2 className="font-display text-2xl">No matching courses</h2><p className="mt-2 text-sm text-muted-foreground">Try another topic or view both learning paths.</p><Button variant="outline" className="mt-5" onClick={clear}><X aria-hidden />Clear filters</Button></div>}
      <div className="mt-12 flex flex-col justify-between gap-5 border-t pt-6 sm:flex-row sm:items-center">
        <div><h2 className="font-display text-2xl">Looking for the next intake?</h2><p className="mt-2 text-sm text-muted-foreground">Dates, duration, schedule and fees are not yet confirmed.</p></div>
        <Button variant="outline" asChild><Link to="/cohorts">View intake information <ArrowRight aria-hidden /></Link></Button>
      </div>
      <section className="mt-12 border-t pt-8" aria-labelledby="compare-title">
        <h2 id="compare-title" className="font-display text-3xl">Compare the paths</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[580px] text-left text-sm">
            <caption className="sr-only">Product Design and Product Development compared</caption>
            <thead><tr className="border-b"><th scope="col" className="w-1/4 py-4 pr-5 font-medium text-muted-foreground">Your focus</th><th scope="col" className="w-[37.5%] py-4 pr-5 font-medium">Product Design</th><th scope="col" className="py-4 font-medium">Product Development</th></tr></thead>
            <tbody>{[
              ["Learn to", "Research user needs and design clear experiences", "Build, test and deploy working digital products"],
              ["Core topics", "User research, UX, UI, prototyping and design systems", "Software engineering, no-code/low-code and AI implementation"],
              ["Project work", "Research, interface designs and interactive prototypes", "Code, deployed products and integrated features"],
              ["Duration & fees", "To be confirmed", "To be confirmed"],
            ].map(([label, a, b]) => <tr key={label} className="border-b"><th scope="row" className="py-4 pr-5 font-medium text-muted-foreground">{label}</th><td className="py-4 pr-5">{a}</td><td className="py-4">{b}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">Not sure which fits? <Link to="/contact" className="font-medium text-foreground underline underline-offset-4 hover:text-redline">Ask the school</Link> or select “Help me choose” when you register your interest.</p>
      </section>
    </section>
  );
}