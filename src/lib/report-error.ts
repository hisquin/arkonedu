type ErrorContext = Record<string, unknown>;

const MAX_MESSAGE_LENGTH = 500;
const MAX_STACK_LENGTH = 2_000;
const MAX_CONTEXT_VALUE_LENGTH = 120;

function describeError(error: unknown): string {
  if (error instanceof Error) return error.message || error.name;
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message.length > 0) return message;
  }
  return "Unknown error";
}

function safeContext(context: ErrorContext): Record<string, string | number | boolean> {
  const safe: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(context)) {
    if (typeof value === "string") safe[key] = value.slice(0, MAX_CONTEXT_VALUE_LENGTH);
    else if (typeof value === "number" || typeof value === "boolean") safe[key] = value;
  }
  return safe;
}

/**
 * Sends a client-side error to the server log without blocking the UI.
 * Context values must be labels and codes, never form contents or personal data.
 */
export function reportError(error: unknown, context: ErrorContext = {}) {
  if (typeof window === "undefined") return;

  const stack = error instanceof Error && error.stack ? error.stack.slice(0, MAX_STACK_LENGTH) : undefined;
  const body = JSON.stringify({
    message: describeError(error).slice(0, MAX_MESSAGE_LENGTH),
    route: window.location.pathname,
    context: safeContext(context),
    ...(stack ? { stack } : {}),
  });

  try {
    if (typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon("/api/client-error", blob)) return;
    }
  } catch {
    // Fall through to fetch when beacons are blocked or unavailable.
  }

  if (typeof fetch !== "function") return;
  void fetch("/api/client-error", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}
