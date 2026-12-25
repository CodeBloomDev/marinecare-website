import test from "node:test";
import assert from "node:assert/strict";
import { allow } from "../server/security.mjs";
import {
  handle,
  issue,
  env,
  post,
  token,
  success,
  form,
} from "./contact-fixture.mjs";
test("issues a secure cookie without JavaScript", async () => {
  const r = await handle(
    new Request("https://example.test/api/contact?check=1"),
    env,
    "one",
  );
  assert.match(r.headers.get("set-cookie"), /HttpOnly.*Secure/);
});
test("sends escaped HTML, reply-to, fields and local time", async () => {
  const messages = [];
  const r = await post(form(), async (m) => {
    messages.push(m);
    return success();
  });
  assert.equal(r.status, 200);
  assert.equal(messages.length, 1);
  assert.equal(messages[0].subject, "[General enquiry] Test");
  assert.match(messages[0].html, /&lt;Firm&gt;/);
  assert.match(messages[0].text, /Asia\/Dhaka/);
  assert.match(messages[0].text, /^Terms of Service: Agreed$/m);
  assert.match(messages[0].text, /Privacy Policy: .*not marketing consent/);
  assert.equal(messages[0].replyTo, "test@example.test");
});
test("native success and optional acknowledgement", async () => {
  let calls = 0;
  const r = await post(
    form(),
    async () => {
      calls++;
      return success();
    },
    token,
    "text/html",
    { ...env, SEND_ACKNOWLEDGEMENT: "true" },
  );
  assert.equal(calls, 2);
  assert.match(await r.text(), /<main>/);
});
test("rejects spam, premature submissions and invalid fields", async () => {
  for (const [k, v] of [
    ["website", "bot"],
    ["email", "bad"],
    ["company", ""],
    ["consent", ""],
  ]) {
    const d = form();
    d.set(k, v);
    assert.equal((await post(d, success)).status, 400);
  }
  assert.equal(
    (await post(form(), success, issue(env.RESEND_API_KEY))).status,
    400,
  );
});
test("delivery failure is recoverable, without exposing provider data", async () => {
  const r = await post(form(), async () => ({
    error: { message: "private error" },
  }));
  assert.equal(r.status, 502);
  assert.doesNotMatch(await r.text(), /private error/);
});
test("survey request validates IMO and submits vessel details", async () => {
  const d = form();
  for (const [k, v] of Object.entries({
    kind: "instruction",
    vessel: "Example",
    port: "Payra",
    date: "2027-01-10",
    survey: "risk-assessment",
    partyRole: "Broker",
    imo: "12",
  }))
    d.set(k, v);
  assert.equal((await post(d, success)).status, 400);
  d.set("imo", "1234567");
  const r = await post(d, async (m) => {
    assert.equal(m.subject, "[Survey request] Example");
    assert.equal(m.attachments.length, 1); // The logo.
    return success();
  });
  assert.equal(r.status, 200);
});
test("rate limit expires", () => {
  for (let n = 0; n < 8; n++) assert.equal(allow("bucket", 10), true);
  assert.equal(allow("bucket", 11), false);
  assert.equal(allow("bucket", 910000), true);
});
