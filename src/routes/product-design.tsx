import { createFileRoute } from "@tanstack/react-router";
import { DisciplinePage, type Discipline } from "@/components/site/DisciplinePage";
import wall from "@/assets/design-wall.jpg";

const title = "Product Design (UI/UX) — Arkon School";
const description =
  "Learn product thinking, user research, UX and UI design, prototyping, design systems and usability testing at Arkon School in Kigali.";

export const Route = createFileRoute("/product-design")({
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
  component: () => <DisciplinePage d={d} />,
});

const d: Discipline = {
  slug: "product-design",
  name: "Product Design",
  scope: "UI/UX",
  headline: ["Design", "products", "people can actually use."],
  note: "not decoration",
  intro:
    "Product Design at Arkon School is UI/UX design practised the way product teams do it: understand the problem, test your thinking with real people, then design interfaces precise enough to be built.",
  image: { src: wall, alt: "Hands pinning printed app screens to a cork research wall", w: 1200, h: 1504 },
  areas: [
    { title: "Product thinking and discovery", body: "Framing the right problem, understanding constraints and deciding what is worth designing at all." },
    { title: "User research", body: "Interviews, observation and synthesis — turning what people say and do into decisions." },
    { title: "UX design", body: "Flows, information architecture and interaction design that make a product understandable." },
    { title: "Wireframing and prototyping", body: "From paper sketches to interactive prototypes you can put in front of users." },
    { title: "UI design", body: "Typography, layout, colour and detail — interfaces that are clear, accessible and considered." },
    { title: "Design systems", body: "Components, tokens and documentation that keep a product consistent as it grows." },
    { title: "Usability testing", body: "Planning sessions, watching people use your work, and improving it based on evidence." },
  ],
  outcomes: [
    "Case studies that show your process, not only final screens",
    "Research findings you gathered and acted on",
    "Interactive prototypes tested with real users",
    "A working design system for a product of your own",
  ],
  suits: [
    "You notice when an app is confusing — and want to know how to fix it.",
    "You draw, write or make things and want to apply that to digital products.",
    "You're switching careers and want structured, practical training.",
    "You already design and want stronger process and critique.",
  ],
  other: { to: "/product-development", label: "Product Development" },
};
