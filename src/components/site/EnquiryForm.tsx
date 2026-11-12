import { useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, ArrowRight, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { validateEnquiry, type EnquiryErrors, type EnquiryKind } from "@/lib/enquiry";
import type { Track } from "@/lib/courses";
import { cn } from "@/lib/utils";

const field = "mt-2 w-full rounded-md border border-input bg-card px-3 py-3 text-base placeholder:text-muted-foreground focus:border-foreground aria-[invalid=true]:border-destructive";

function Label({ htmlFor, children, optional = false }: { htmlFor: string; children: string; optional?: boolean }) {
  return <label htmlFor={htmlFor} className="text-sm font-medium">{children}<span className="ml-1.5 font-normal text-muted-foreground">{optional ? "(optional)" : "(required)"}</span></label>;
}

export function EnquiryForm({ kind, defaultTrack }: { kind: EnquiryKind; defaultTrack?: Track | undefined }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [track, setTrack] = useState(defaultTrack ?? "");
  const [receipt, setReceipt] = useState<{ email: string; track?: string }>({ email: "" });
  const inFlight = useRef(false);
  const requestId = useRef<string | undefined>(undefined);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => { if (status === "sent") confirmation.current?.focus(); }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current || status === "sent") return;
    const fd = new FormData(e.currentTarget);
    const get = (key: string) => { const value = fd.get(key); return typeof value === "string" && value.trim() ? value : undefined; };
    const result = validateEnquiry(kind, {
      full_name: get("full_name") ?? "",
      email: get("email") ?? "",
      track: kind === "interest" ? track || undefined : undefined,
      organisation: get("organisation"),
      message: get("message"),
    });
    setErrors(result.errors);
    if (!result.data) {
      const first = Object.keys(result.errors)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    inFlight.current = true;
    setStatus("sending");
    const data = result.data;
    requestId.current ??= crypto.randomUUID();
    try {
      const { error } = await supabase.from("enquiries").insert({
        id: requestId.current,
        kind,
        full_name: data.full_name,
        email: data.email,
        track: data.track ?? null,
        organisation: data.organisation ?? null,
        message: data.message ?? null,
        phone: null,
        background: null,
      });
      // A retry with the same UUID can only conflict with this form's earlier saved request.
      if (error && error.code !== "23505") { setStatus("error"); return; }
      setReceipt({ email: data.email, track: data.track });
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "sent") {
    const course = receipt.track === "product-design" ? "Product Design" : receipt.track === "product-development" ? "Product Development" : "Help me choose";
    return <div ref={confirmation} role="status" tabIndex={-1} className="border-t pt-6 focus-visible:outline-none">
      <CheckCircle2 className="mb-4 size-8" aria-hidden />
      <h2 className="font-display text-3xl">{kind === "interest" ? "You’re on the interest list." : "Your message is saved."}</h2>
      {kind === "interest" && <p className="mt-4 text-sm font-medium">Course: {course}</p>}
      <p className="mt-3 max-w-lg break-words leading-relaxed text-muted-foreground">{kind === "interest" ? <>We’ll contact you at <strong className="font-medium text-foreground">{receipt.email}</strong> when programme dates and applications are confirmed.</> : <>The school will reply to <strong className="font-medium text-foreground">{receipt.email}</strong>.</>}</p>
      {kind === "interest" && <p className="mt-4 text-sm text-muted-foreground">This is an interest registration, not enrollment or a reserved place. No payment is required.</p>}
    </div>;
  }

  const err = (key: keyof EnquiryErrors) => errors[key] ? <p id={`e-${key}`} className="mt-2 text-sm text-destructive">{errors[key]}</p> : null;
  const aria = (key: keyof EnquiryErrors) => ({ id: `f-${key}`, name: key, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `e-${key}` : undefined });

  return <form onSubmit={onSubmit} noValidate className="space-y-6" aria-busy={status === "sending"}>
    <fieldset disabled={status === "sending"} className="min-w-0 space-y-6 disabled:opacity-70">
      {kind === "interest" && <div>
        <Label htmlFor="f-track">Course</Label>
        <select {...aria("track")} required value={track} onChange={(e) => setTrack(e.target.value as Track)} className={field}>
          <option value="">Select a course</option><option value="product-design">Product Design — UI/UX</option><option value="product-development">Product Development — Software, No-Code & AI</option><option value="undecided">Help me choose</option>
        </select>{err("track")}
      </div>}
      <div className="grid gap-6 sm:grid-cols-2">
        <div><Label htmlFor="f-full_name">Full name</Label><input {...aria("full_name")} required autoComplete="name" maxLength={120} className={field} />{err("full_name")}</div>
        <div><Label htmlFor="f-email">Email</Label><input {...aria("email")} required type="email" autoComplete="email" maxLength={255} className={field} />{err("email")}</div>
      </div>
      {kind === "partnership" && <div><Label htmlFor="f-organisation" optional>Organisation</Label><input {...aria("organisation")} autoComplete="organization" maxLength={160} className={field} />{err("organisation")}</div>}
      <div><Label htmlFor="f-message" optional={kind === "interest"}>{kind === "interest" ? "Question or learning goal" : "Message"}</Label><textarea {...aria("message")} required={kind !== "interest"} maxLength={4000} rows={kind === "interest" ? 3 : 4} className={cn(field, "resize-y")} />{err("message")}</div>
    </fieldset>
    {status === "error" && <p role="alert" className="border-l-2 border-destructive pl-3 text-sm text-destructive">We couldn’t confirm your submission. Your entries are still here; check your connection and try again.</p>}
    <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
      {status === "sending" ? <><Loader2 className="animate-spin" aria-hidden />Sending…</> : <>{kind === "interest" ? "Register my interest" : "Send message"}<ArrowRight aria-hidden /></>}
    </Button>
    <p className="text-xs leading-relaxed text-muted-foreground">We use your details only to reply to you about Arkon School.</p>
  </form>;
}
