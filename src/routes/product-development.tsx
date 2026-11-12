import { createFileRoute } from "@tanstack/react-router";
import { DisciplinePage, type Discipline } from "@/components/site/DisciplinePage";
import desk from "@/assets/build-desk.jpg";

const title = "Product Development — Software, No-Code and AI — Arkon School";
const description =
  "Learn software engineering, frontend and backend development, no-code/low-code and AI implementation at Arkon School in Kigali.";

export const Route = createFileRoute("/product-development")({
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
  slug: "product-development",
  name: "Product Development",
  scope: "Software Engineering, No-Code/Low-Code, AI Implementation",
  headline: ["Build", "software", "that does its job — reliably."],
  note: "and ship it",
  intro:
    "Product Development covers the full path from idea to working product: writing software, choosing no-code and low-code tools when they're the smarter route, and putting AI to work where it genuinely helps.",
  image: { src: desk, alt: "A developer at a desk with code on screen and a hand-drawn system diagram", w: 1200, h: 1504 },
  areas: [
    { title: "Software engineering foundations", body: "Programming, version control, debugging and writing code other people can read." },
    { title: "Frontend development", body: "Building interfaces for the web that are fast, accessible and faithful to the design." },
    { title: "Backend development", body: "Data, APIs, authentication and the logic that makes a product work behind the screen." },
    { title: "No-code and low-code", body: "Knowing when a visual tool gets a working product to people faster — and how to use it well." },
    { title: "AI implementation and integration", body: "Using AI models inside real products: where they help, where they don't, and how to build around them." },
    { title: "Testing and deployment", body: "Checking that things work, putting them online and keeping them running." },
  ],
  outcomes: [
    "Deployed products people can open and use",
    "Code repositories that show how you work",
    "Products built with no-code or low-code tools",
    "A working AI feature integrated into a real application",
  ],
  suits: [
    "You want to build things, not just read about building them.",
    "You've taught yourself some code and want structure and feedback.",
    "You're curious how AI is put into products — beyond chatting with it.",
    "You'd like to move from ideas to working software, with or without code.",
  ],
  other: { to: "/product-design", label: "Product Design — UI/UX" },
};
