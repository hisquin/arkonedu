import { z } from "zod";

export type EnquiryKind = "interest" | "contact" | "partnership";
export const enquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name.").max(120, "Please keep your name under 120 characters."),
  email: z.string().trim().email("Please enter a valid email address.").max(255, "Please keep your email under 255 characters."),
  track: z.enum(["product-design", "product-development", "undecided"]).optional(),
  organisation: z.string().trim().max(160, "Please keep the organisation name under 160 characters.").optional(),
  message: z.string().trim().max(4000, "Please keep this under 4,000 characters.").optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export function validateEnquiry(kind: EnquiryKind, input: unknown) {
  const parsed = enquirySchema.safeParse(input);
  const errors: EnquiryErrors = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof EnquiryInput;
      errors[key] ??= issue.message;
    }
    return { data: undefined, errors };
  }
  if (kind === "interest" && !parsed.data.track) errors.track = "Choose a course, or select ‘Help me choose’.";
  if (kind !== "interest" && !parsed.data.message) errors.message = "Please write a short message.";
  return { data: Object.keys(errors).length ? undefined : parsed.data, errors };
}