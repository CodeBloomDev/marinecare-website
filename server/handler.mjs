import f from "../src/data/form.json" with { type: "json" };
import { issue, mature, allow, boundedForm, FormError } from "./security.mjs";
import { validate } from "./validate.mjs";
import { escapeHtml } from "./html.mjs";
import { deliver } from "./mail.mjs";
export async function handle(request, env, ip, send) {
  const headers = {
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  function reply(message, status) {
    if (request.headers.get("accept")?.includes("application/json"))
      return Response.json({ message }, { status, headers });
    return new Response(
      '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Marinecare enquiry</title><main><h1>Marinecare</h1><p>' +
        escapeHtml(message) +
        '</p><p><a href="mailto:' +
        f.email +
        '">' +
        f.email +
        '</a></p><a href="/">Return to Marinecare</a></main></html>',
      {
        status,
        headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
      },
    );
  }
  try {
    if (
      request.method === "GET" &&
      new URL(request.url).searchParams.has("check")
    ) {
      if (!env.RESEND_API_KEY) return reply(f.failure, 503);
      const secure =
        new URL(request.url).protocol === "https:" ? "; Secure" : "";
      return new Response(null, {
        status: 200,
        headers: {
          ...headers,
          "Content-Type": "text/html",
          "Set-Cookie":
            "mc_form=" +
            issue(env.RESEND_API_KEY) +
            "; HttpOnly; SameSite=Strict; Path=/api/contact; Max-Age=7200" +
            secure,
        },
      });
    }
    if (request.method !== "POST")
      return reply("Use the contact or instruction form.", 405);
    if (!env.RESEND_API_KEY) throw Error("configuration");
    if (!allow(ip))
      throw new FormError(
        "Too many submissions. Please call or try again later.",
        429,
      );
    if (!mature(request.headers.get("cookie"), env.RESEND_API_KEY))
      throw new FormError(
        "Reload the form, allow cookies and wait a moment before submitting.",
      );
    const submission = await validate(await boundedForm(request));
    await deliver(submission, env, send);
    return reply(f.success, 200);
  } catch (e) {
    console.warn("failure");
    return e instanceof FormError
      ? reply(e.message, e.status)
      : reply(f.failure, 502);
  }
}
