import { createFileRoute } from "@tanstack/react-router";

const MAX_BODY_LENGTH = 8_000;

function readText(value: unknown, maxLength: number): string | undefined {
  return typeof value === "string" ? value.slice(0, maxLength) : undefined;
}

/**
 * Small sink for browser errors. It only writes a structured log line: no
 * database write, no PII, no response body. The edge keeps the logs.
 */
export const Route = createFileRoute("/api/client-error")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        const host = request.headers.get("host");
        if (origin) {
          try {
            if (!host || new URL(origin).host !== host) return new Response(null, { status: 403 });
          } catch {
            return new Response(null, { status: 403 });
          }
        }

        const raw = await request.text();
        if (raw.length > MAX_BODY_LENGTH) return new Response(null, { status: 413 });

        let payload: Record<string, unknown>;
        try {
          const parsed: unknown = JSON.parse(raw);
          payload = parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
        } catch {
          return new Response(null, { status: 400 });
        }

        console.error(
          "[client-error]",
          JSON.stringify({
            message: readText(payload["message"], 500) ?? "Unknown error",
            route: readText(payload["route"], 200),
            context: payload["context"],
            stack: readText(payload["stack"], 2_000),
            at: new Date().toISOString(),
          }),
        );

        return new Response(null, { status: 204 });
      },
    },
  },
});
