import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Loader2, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type Kind = "interest" | "contact" | "partnership";

const schema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  phone: z.string().trim().max(40).optional(),
  track: z.enum(["product-design", "product-development", "undecided"]).optional(),
  background: z.string().trim().max(80).optional(),
  organisation: z.string().trim().max(160).optional(),
  message: z.string().trim().max(4000, "Please keep this under 4,000 characters.").optional(),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const field =
  "w-full border-0 border-b border-input bg-transparent px-0 py-3 text-lg outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-redline focus-visible:outline-none aria-[invalid=true]:border-destructive";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
      {children}
      {optional && <span className="ml-2 normal-case tracking-normal">(optional)</span>}
    </label>
  );
}

export function EnquiryForm({ kind, defaultTrack }: { kind: Kind; defaultTrack?: "product-design" | "product-development" | undefined }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [track, setTrack] = useState<string>(defaultTrack ?? "");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => {
      const v = fd.get(k);
      return typeof v === "string" && v.trim() !== "" ? v : undefined;
    };
    const parsed = schema.safeParse({
      full_name: get("full_name") ?? "",
      email: get("email") ?? "",
      phone: get("phone"),
      track: kind === "interest" ? (track || undefined) : undefined,
      background: get("background"),
      organisation: get("organisation"),
      message: get("message"),
    });
    const errs: Errors = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) errs[issue.path[0] as keyof Errors] ??= issue.message;
    }
    if (kind === "interest" && !track) errs.track = "Choose a discipline, or tell us you're undecided.";
    if (kind !== "interest" && !get("message")) errs.message = "Please write a short message.";
    setErrors(errs);
    if (Object.keys(errs).length || !parsed.success) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    const p = parsed.data;
    const { error } = await supabase.from("enquiries").insert({
      kind,
      full_name: p.full_name,
      email: p.email,
      phone: p.phone ?? null,
      track: p.track ?? null,
      background: p.background ?? null,
      organisation: p.organisation ?? null,
      message: p.message ?? null,
    });
    if (error) {
      console.error(error);
      setStatus("error");
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-t-2 border-redline pt-8">
        <p className="font-display text-4xl leading-tight">Received. Thank you.</p>
        <p className="mt-4 max-w-md text-muted-foreground">
          {kind === "interest"
            ? "Your details are saved with the admissions team. We'll write to you when programme dates and the application process are confirmed."
            : "Your message has reached the Arkon School team. We'll reply by email."}
        </p>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`e-${k}`} className="mt-2 text-sm text-destructive">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof Errors) => ({
    id: `f-${k}`,
    name: k,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-9">
      <div className="grid gap-9 md:grid-cols-2">
        <div>
          <Label htmlFor="f-full_name">Full name</Label>
          <input {...aria("full_name")} autoComplete="name" className={field} />
          {err("full_name")}
        </div>
        <div>
          <Label htmlFor="f-email">Email</Label>
          <input {...aria("email")} type="email" autoComplete="email" className={field} />
          {err("email")}
        </div>
      </div>

      {kind === "interest" && (
        <>
          <fieldset aria-describedby={errors.track ? "e-track" : undefined}>
            <legend id="f-track" tabIndex={-1} className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Which discipline?
            </legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { v: "product-design", t: "Product Design", s: "UI/UX" },
                { v: "product-development", t: "Product Development", s: "Engineering, no-code, AI" },
                { v: "undecided", t: "Not sure yet", s: "Help me choose" },
              ].map((o) => (
                <label
                  key={o.v}
                  className={cn(
                    "cursor-pointer border p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-redline",
                    track === o.v ? "border-foreground bg-foreground text-background" : "hover:border-foreground",
                  )}
                >
                  <input type="radio" name="track" value={o.v} checked={track === o.v} onChange={() => setTrack(o.v)} className="sr-only" />
                  <span className="block font-display text-xl">{o.t}</span>
                  <span className={cn("text-sm", track === o.v ? "text-background/70" : "text-muted-foreground")}>{o.s}</span>
                </label>
              ))}
            </div>
            {err("track")}
          </fieldset>
          <div className="grid gap-9 md:grid-cols-2">
            <div>
              <Label htmlFor="f-background" optional>Where are you now?</Label>
              <select {...aria("background")} defaultValue="" className={cn(field, "appearance-none")}>
                <option value="">Select one</option>
                <option>Secondary school leaver</option>
                <option>University student</option>
                <option>Recent graduate</option>
                <option>Switching careers</option>
                <option>Already working in tech</option>
                <option>Other</option>
              </select>
            </div>
            <div>
              <Label htmlFor="f-phone" optional>Phone / WhatsApp</Label>
              <input {...aria("phone")} type="tel" autoComplete="tel" className={field} />
            </div>
          </div>
        </>
      )}

      {kind === "partnership" && (
        <div>
          <Label htmlFor="f-organisation" optional>Organisation</Label>
          <input {...aria("organisation")} autoComplete="organization" className={field} />
        </div>
      )}

      <div>
        <Label htmlFor="f-message" optional={kind === "interest"}>
          {kind === "interest" ? "What would you like to be able to build?" : "Message"}
        </Label>
        <textarea {...aria("message")} rows={4} className={cn(field, "resize-y")} />
        {err("message")}
      </div>

      {status === "error" && (
        <p role="alert" className="border-l-2 border-destructive pl-4 text-sm text-destructive">
          Your details couldn't be sent. Please check your connection and try again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex items-center gap-3 bg-foreground px-7 py-4 text-base font-medium text-background transition-colors hover:bg-redline disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            {kind === "interest" ? "Register my interest" : "Send message"}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </>
        )}
      </button>
      <p className="text-xs text-muted-foreground">We use your details only to reply to you about Arkon School.</p>
    </form>
  );
}
