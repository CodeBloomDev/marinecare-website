import { createHmac, timingSafeEqual } from "node:crypto";
const windowMs = 15 * 60_000,
  minMs = 2500,
  ttl = 2 * 60 * 60_000;
const buckets = new Map();
export function allow(ip, now = Date.now()) {
  for (const [key, value] of buckets)
    if (value.until <= now) buckets.delete(key);
  const bucket = buckets.get(ip) ?? { count: 0, until: now + windowMs };
  if (bucket.count >= 8 || (!buckets.has(ip) && buckets.size >= 10000))
    return false;
  bucket.count++;
  buckets.set(ip, bucket);
  return true;
}
const mac = (stamp, key) =>
  createHmac("sha256", key).update(stamp).digest("hex");
export function issue(key, now = Date.now()) {
  return now + "." + mac(String(now), key);
}
export function mature(cookie, key, now = Date.now()) {
  const m = /(?:^|;\s*)mc_form=(\d{13})\.([a-f0-9]{64})(?:;|$)/.exec(
    cookie || "",
  );
  if (!m) return false;
  const age = now - Number(m[1]);
  return (
    age >= minMs &&
    age <= ttl &&
    timingSafeEqual(Buffer.from(m[2]), Buffer.from(mac(m[1], key)))
  );
}
// Future Turnstile integration: verify the challenge server-side before sending mail.
export async function boundedForm(request) {
  const limit = 5_000_000 + 128_000;
  if (Number(request.headers.get("content-length")) > limit)
    throw new FormError("Attachments exceed the 5 MB limit.", 413);
  const reader = request.body?.getReader();
  if (!reader) throw new FormError("The form is empty.");
  let size = 0;
  const chunks = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > limit) {
      await reader.cancel();
      throw new FormError("Attachments exceed the 5 MB limit.", 413);
    }
    chunks.push(value);
  }
  try {
    return await new Response(Buffer.concat(chunks), {
      headers: { "content-type": request.headers.get("content-type") || "" },
    }).formData();
  } catch {
    throw new FormError("The form could not be read.");
  }
}
export class FormError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
