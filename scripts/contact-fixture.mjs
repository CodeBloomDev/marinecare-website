import { handle } from "../server/handler.mjs";
import { issue } from "../server/security.mjs";
const env = {
  RESEND_API_KEY: "local-test-only",
  CONTACT_FROM: "test@example.test",
  CONTACT_TO: "office@example.test",
};
const form = () => {
  const data = new FormData();
  for (const [k, v] of Object.entries({
    kind: "contact",
    name: "Test",
    company: "<Firm>",
    email: "test@example.test",
    phone: "0123",
    message: "Attendance",
    consent: "yes",
  }))
    data.set(k, v);
  return data;
};
const token = issue(env.RESEND_API_KEY, Date.now() - 3000);
let sequence = 0;
const post = (
  form,
  send,
  cookie = token,
  accept = "application/json",
  options = env,
) =>
  handle(
    new Request("https://example.test/api/contact", {
      method: "POST",
      body: form,
      headers: { cookie: "mc_form=" + cookie, accept },
    }),
    options,
    String(sequence++),
    send,
  );
const success = async () => ({ data: { id: "test-id" } });
export { handle, issue, env, post, token, success, form };

export const pdf = (n) =>
  new File(["%PDF-", new Uint8Array(n - 5)], "report.pdf", {
    type: "application/pdf",
  });
