import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { container, Eyebrow } from "@/components/site/Blocks";
import { Button } from "@/components/ui/button";
import { Redline } from "@/components/site/Redline";
import { CourseCard } from "@/components/site/CourseCard";
import { HeroScene } from "@/components/site/HeroScene";
import { courses } from "@/lib/courses";
import bench from "@/assets/workbench.jpg";

const title = "Arkon School — Product Design & Product Development in Kigali";
const description =
  "Explore Product Design (UI/UX) and Product Development at Arkon School by ArkonMade in Kigali. Compare courses, check upcoming intakes and register your interest.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="home-opening relative isolate overflow-hidden bg-foreground text-background">
        <img
          src={bench}
          alt="Paper wireframes, a pencil and a laptop on a product studio workbench"
          width={1600}
          height={1104}
          fetchPriority="high"
          data-scroll-parallax="5"
          className="absolute inset-0 -z-20 h-full w-full scale-110 object-cover object-center"
        />
        <div className="home-shade absolute inset-0 -z-10" aria-hidden />
        <div className="pointer-events-none absolute right-[-10%] top-1/2 hidden h-[112%] w-[46%] -translate-y-1/2 md:block">
          <HeroScene />
        </div>
        <div className={`${container} relative z-10 py-10 md:py-14`}>
          <Eyebrow className="text-background/80">A school by ArkonMade · Kigali</Eyebrow>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Arkon School
          </h1>
          <p className="mt-5 max-w-xl text-xl leading-relaxed sm:text-2xl">
            Product Design. Product Development.
            <br />
            Learn to make things that <Redline>work.</Redline>
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-background/80">
            Practical learning, thoughtful feedback and useful digital products.
          </p>
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="mt-7 bg-background text-foreground hover:bg-background hover:text-redline"
          >
            <Link to="/courses">
              Explore courses <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      <section className={`${container} py-10 md:py-12`}>
        <div data-reveal className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Choose your path</Eyebrow>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Two disciplines. One practical approach.
            </h2>
          </div>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-redline"
          >
            Compare courses <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div data-reveal-group className="grid gap-6 md:grid-cols-2">
          {courses.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      </section>

      <section className="border-y bg-muted/50">
        <div
          className={`${container} flex flex-col justify-between gap-6 py-8 sm:flex-row sm:items-center`}
          data-reveal
        >
          <div className="flex items-start gap-4">
            <CalendarDays className="mt-1 size-6 shrink-0 text-muted-foreground" aria-hidden />
            <div>
              <h2 className="font-display text-2xl">Planning your next step?</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Intake dates, duration and fees are being confirmed. Interest registration is open;
                applications are not yet open.
              </p>
            </div>
          </div>
          <Button variant="outline" asChild>
            <Link to="/cohorts">
              Upcoming intakes <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </section>

      <section className={`${container} grid gap-8 py-10 md:grid-cols-2 md:py-12`}>
        <div data-reveal>
          <Eyebrow>Studio roots</Eyebrow>
          <h2 className="mt-3 font-display text-3xl">
            Learn by making.
            <br />
            Improve through <Redline>feedback.</Redline>
          </h2>
        </div>
        <div data-reveal data-reveal-delay="0.1">
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Arkon School grows out of ArkonMade, a product design and development studio in Rwanda.
            Our approach centres on practical projects, testing and revision.
          </p>
          <Link
            to="/about"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 hover:text-redline"
          >
            About the school <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
