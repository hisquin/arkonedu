import designImage from "@/assets/design-wall.jpg";
import developmentImage from "@/assets/build-desk.jpg";

export type Track = "product-design" | "product-development";
export type CourseFilter = "all" | Track;

export const courses = [
  {
    slug: "product-design" as const,
    name: "Product Design",
    scope: "UI/UX Design",
    description: "Understand people, design clear interfaces and test useful digital products.",
    topics: "User research, UX, UI, prototyping, design systems, usability testing",
    image: designImage,
    imageAlt: "Printed interface designs on a research wall",
    duration: null,
    nextIntake: null,
    enrollmentOpen: false,
  },
  {
    slug: "product-development" as const,
    name: "Product Development",
    scope: "Software Engineering · No-Code/Low-Code · AI",
    description: "Turn ideas into working software with code, visual tools and practical AI implementation.",
    topics: "Software engineering, frontend, backend, no-code, low-code, AI implementation, testing, deployment",
    image: developmentImage,
    imageAlt: "Code and a hand-drawn system diagram on a developer’s desk",
    duration: null,
    nextIntake: null,
    enrollmentOpen: false,
  },
];

export function filterCourses(query: string, filter: CourseFilter) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return courses.filter((course) => {
    const searchable = `${course.name} ${course.scope} ${course.description} ${course.topics}`.toLowerCase();
    return (filter === "all" || course.slug === filter) && terms.every((term) => searchable.includes(term));
  });
}