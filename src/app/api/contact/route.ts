import { profile } from "@/data/profile";

export const runtime = "nodejs";
const attempts = new Map<string, number>();
const MAX_BYTES = 16_384;

// A per-instance cooldown supplements the provider's own spam filtering.
export async function POST(request: Request) {
  const respond = (error: string, status: number) => Response.json({ error }, { status });
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return respond("invalid_origin", 403);
  }
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return respond("invalid_request", 415);
  }
  let body: Record<string, unknown>;
  try {
    const reader = request.body?.getReader();
    if (!reader) return respond("invalid_request", 400);
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) { await reader.cancel(); return respond("too_large", 413); }
      chunks.push(value);
    }
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!body || typeof body !== "object" || Array.isArray(body)) return respond("invalid_request", 400);
  } catch { return respond("invalid_request", 400); }
  const field = (key: string) => typeof body[key] === "string" ? (body[key] as string).trim() : "";
  const name = field("name"), email = field("email"), subject = field("subject"), message = field("message");
  if (field("website") || !name || name.length > 100 || !email || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || subject.length > 150 ||
      /[\r\n]/.test(name + email + subject) || !message || message.length > 5000) {
    return respond("validation", 400);
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();
  for (const [key, time] of attempts) if (now - time > 60_000) attempts.delete(key);
  if (attempts.has(ip)) return respond("rate_limit", 429);
  if (attempts.size > 5000) return respond("rate_limit", 429);
  attempts.set(ip, now);
  try {
    const upstream = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", Referer: `${new URL(request.url).origin}/` },
      body: JSON.stringify({ name, email, message, _subject: `Portfolio: ${subject}`, _replyto: email, _template: "table" }),
      signal: AbortSignal.timeout(15_000),
    });
    const result = await upstream.json();
    if (!upstream.ok || !(result.success === true || result.success === "true")) {
      const activation = /activat|confirm.*email/i.test(String(result.message ?? ""));
      return respond(activation ? "activation_required" : "provider_error", 502);
    }
    return Response.json({ ok: true });
  } catch { return respond("provider_error", 502); }
}
