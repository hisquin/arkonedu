import { useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, ArrowRight, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { validateEnquiry, type EnquiryErrors, type EnquiryKind } from "@/lib/enquiry";
import { reportError } from "@/lib/report-error";
import type { Track } from "@/lib/courses";
import { cn } from "@/lib/utils";

const field = "mt-2 w-full rounded-md border border-input bg-card px-3 py-3 text-base placeholder:text-muted-foreground focus:border-foreground aria-[invalid=true]:border-destructive";
const TIMEOUT_MS = 10_000;

// A browser-level limit slows casual abuse. The database and edge must still
// enforce the real limit, because a client check can be bypassed.
const ATTEMPT_KEY = "arkon-enquiry-attempts";
const ATTEMPT_WINDOW_MS = 60 * 60 * 1000;
const MAX_ATTEMPTS = 5;

function recentAttempts(): number[] {
  try {
    const raw = localStorage.getItem(ATTEMPT_KEY);
    const list: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) return [];
    const now = Date.now();
    return list.filter(
      (value): value is number => typeof value === "number" && now - value < ATTEMPT_WINDOW_MS,
    );
  } catch {
    return [];
  }
}

function recordAttempt() {
  try {
    localStorage.setItem(ATTEMPT_KEY, JSON.stringify([...recentAttempts(), Date.now()].slice(-MAX_ATTEMPTS)));
  } catch {
    // Private mode or a full quota must not block the enquiry.
  }
}

function isTimeout(error: unknown): boolean {
  if (!error || typeof error !== "object" || !("name" in error)) return false;
  const name = String((error as { name?: unknown }).name);
  return name === "TimeoutError" || name === "AbortError";
}

function Label({ htmlFor, children, optional = false }: { htmlFor: string; children: string; optional?: boolean }) {
  return <label htmlFor={htmlFor} className="text-sm font-medium">{children}<span className="ml-1.5 font-normal text-muted-foreground">{optional ? "(optional)" : "(required)"}</span></label>;
}

export function EnquiryForm({ kind, defaultTrack }: { kind: EnquiryKind; defaultTrack?: Track | undefined }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [failure, setFailure] = useState<"timeout" | "other" | null>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [blocked, setBlocked] = useState<string | null>(null);
  const [track, setTrack] = useState(defaultTrack ?? "");
  const [receipt, setReceipt] = useState<{ email: string; track?: string }>({ email: "" });
  const inFlight = useRef(false);
  const requestId = useRef<string | undefined>(undefined);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => { if (status === "sent") confirmation.current?.focus(); }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (inFlight.current || status === "sent") return;
    setBlocked(null);
    setFailure(null);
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
    if (!consent) {
      setConsentError("Please agree to the privacy policy before you send.");
      document.getElementById("f-consent")?.focus();
      return;
    }
    setConsentError(null);
    if (recentAttempts().length >= MAX_ATTEMPTS) {
      setBlocked("Too many submissions from this browser. Please try again in an hour.");
      return;
    }
    // A hidden field catches simple bots. They receive the normal confirmation
    // screen but nothing is saved.
    if (get("hp_website")) {
      setReceipt({ email: result.data.email, ...(result.data.track ? { track: result.data.track } : {}) });
      setStatus("sent");
      return;
    }
    inFlight.current = true;
    setStatus("sending");
    const data = result.data;
    requestId.current ??= crypto.randomUUID();
    try {
      const { error } = await supabase
        .from("enquiries")
        .insert({
          id: requestId.current,
          kind,
          full_name: data.full_name,
          email: data.email,
          track: data.track ?? null,
          organisation: data.organisation ?? null,
          message: data.message ?? null,
        })
        .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
      // A retry with the same UUID can only conflict with this form's earlier saved request.
      if (error && error.code !== "23505") {
        reportError(error, { source: "enquiry_submit", form: kind, code: error.code });
        setFailure("other");
        setStatus("error");
        return;
      }
      recordAttempt();
      setReceipt({ email: data.email, ...(data.track ? { track: data.track } : {}) });
      setStatus("sent");
    } catch (error) {
      reportError(error, { source: "enquiry_submit", form: kind });
      setFailure(isTimeout(error) ? "timeout" : "other");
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
    <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
      <label htmlFor="hp_website">Website</label>
      <input id="hp_website" name="hp_website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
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
      <div className="rounded-md border bg-card/60 p-4">
        <div className="flex items-start gap-3">
          <input
            id="f-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => { setConsent(e.target.checked); setConsentError(null); }}
            aria-invalid={Boolean(consentError)}
            aria-describedby={consentError ? "e-consent" : "consent-help"}
            className="mt-1 size-4 shrink-0 accent-[var(--redline)]"
          />
          <div>
            <label htmlFor="f-consent" className="text-sm font-medium">I agree to the privacy policy.</label>
            <p id="consent-help" className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Read the <a href="/privacy" className="underline underline-offset-4 hover:text-redline">privacy policy</a>. We use your details only to reply to you about Arkon School.
            </p>
          </div>
        </div>
        {consentError && <p id="e-consent" className="mt-2 text-sm text-destructive">{consentError}</p>}
      </div>
    </fieldset>
    {(status === "error" || blocked) && <p role="alert" className="border-l-2 border-destructive pl-3 text-sm text-destructive">
      {blocked ?? (failure === "timeout"
        ? "The request timed out. Your entries are still here; check your connection and try again."
        : "We couldn’t confirm your submission. Your entries are still here; check your connection and try again.")}
    </p>}
    <Button type="submit" size="lg" disabled={status === "sending"} className="w-full sm:w-auto">
      {status === "sending" ? <><Loader2 className="animate-spin" aria-hidden />Sending…</> : <>{kind === "interest" ? "Register my interest" : "Send message"}<ArrowRight aria-hidden /></>}
    </Button>
    <p className="text-xs leading-relaxed text-muted-foreground">We use your details only to reply to you. See the <a href="/privacy" className="underline underline-offset-4 hover:text-redline">privacy policy</a>.</p>
  </form>;
}
