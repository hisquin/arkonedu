import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { courses } from "@/lib/courses";

export function CourseCard({ course }: { course: (typeof courses)[number] }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-lg border bg-card">
      <Link to={`/${course.slug}`} aria-label={`View ${course.name} course`} className="block overflow-hidden">
        <img src={course.image} alt={course.imageAlt} width={1200} height={1504} loading="lazy" className="h-44 w-full object-cover object-center" />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-medium text-muted-foreground">{course.scope}</p>
        <h3 className="mt-3 font-display text-3xl leading-tight">
          <Link to={`/${course.slug}`} className="transition-colors hover:text-redline">{course.name}</Link>
        </h3>
        <p className="mb-6 mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">{course.description}</p>
        <dl className="mt-auto grid grid-cols-2 gap-4 border-t pt-4 text-sm">
          <div><dt className="text-muted-foreground">Duration</dt><dd className="mt-1">To be confirmed</dd></div>
          <div><dt className="text-muted-foreground">Next intake</dt><dd className="mt-1">Not announced</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="size-1.5 rounded-full bg-muted-foreground" aria-hidden />Interest registration only</span>
          <Button variant="outline" asChild><Link to={`/${course.slug}`}>View course <ArrowRight aria-hidden /></Link></Button>
        </div>
      </div>
    </article>
  );
}