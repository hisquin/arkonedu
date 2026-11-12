import { describe, expect, it } from "vitest";
import { courses, filterCourses } from "@/lib/courses";
import { validateEnquiry } from "@/lib/enquiry";

describe("Course discovery", () => {
  it("offers only the two school disciplines", () => { expect(courses.map((c) => c.slug)).toEqual(["product-design", "product-development"]); });
  it("filters by learning track", () => { expect(filterCourses("", "product-design").map((c) => c.slug)).toEqual(["product-design"]); });
  it("finds relevant topics without case sensitivity", () => { expect(filterCourses("  AI  ", "all").map((c) => c.slug)).toEqual(["product-development"]); });
  it("combines all search terms with the selected track", () => { expect(filterCourses("UI research", "product-design").map((c) => c.slug)).toEqual(["product-design"]); expect(filterCourses("AI", "product-design")).toEqual([]); });
  it("returns no invented course for unmatched input", () => { expect(filterCourses("accounting", "all")).toEqual([]); });
  it("does not invent intakes, duration or open enrollment", () => { for (const course of courses) { expect(course.duration).toBeNull(); expect(course.nextIntake).toBeNull(); expect(course.enrollmentOpen).toBe(false); } });
});

describe("Enquiry validation", () => {
  const identity = { full_name: "  Arkon QA  ", email: "  arkon-qa@example.com  " };
  it("requires course selection for interest registration", () => { expect(validateEnquiry("interest", identity).data).toBeUndefined(); });
  it("allows an undecided student to register", () => { expect(validateEnquiry("interest", { ...identity, track: "undecided" }).data?.track).toBe("undecided"); });
  it("trims identity details before saving", () => { expect(validateEnquiry("interest", { ...identity, track: "product-design" }).data).toMatchObject({ full_name: "Arkon QA", email: "arkon-qa@example.com" }); });
  it("rejects invalid emails", () => { expect(validateEnquiry("interest", { ...identity, email: "not-an-email", track: "product-design" }).data).toBeUndefined(); });
  it("requires a message for general questions", () => { expect(validateEnquiry("contact", identity).data).toBeUndefined(); });
  it("requires a message for partnership requests", () => { expect(validateEnquiry("partnership", identity).data).toBeUndefined(); });
});