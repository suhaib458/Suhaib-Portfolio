import { Resend } from "resend";
import { profile } from "@/data/profile";

export const runtime = "nodejs";
const attempts = new Map<string, number>();
const MAX_BYTES = 16_384;

// Best-effort per-instance cooldown, combined with validation and a honeypot.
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
  if (!process.env.RESEND_API_KEY) return respond("not_configured", 503);
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Suhaib Portfolio <onboarding@resend.dev>",
      to: [profile.email],
      replyTo: email,
      subject: `Portfolio: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }, { signal: AbortSignal.timeout(15_000) });
    if (error || !data?.id) return respond("provider_error", 502);
    console.info("Contact email accepted", { emailId: data.id });
    return Response.json({ ok: true });
  } catch { return respond("provider_error", 502); }
}
