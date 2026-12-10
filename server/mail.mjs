import { Resend } from "resend";
import f from "../src/data/form.json" with { type: "json" };
export const escapeHtml = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
export async function deliver({ instruction, values: v, files }, env, send) {
  const from = env.CONTACT_FROM,
    to = env.CONTACT_TO;
  if (!from || !to || !env.RESEND_API_KEY) throw Error("configuration");
  if (!send) {
    const resend = new Resend(env.RESEND_API_KEY);
    send = (m) => resend.emails.send(m);
  }
  const subject = instruction
    ? "[Website] Instruction: " + v.survey + " – " + v.vessel + " – " + v.port
    : "[Website] Enquiry from " + v.name + ", " + v.company;
  const rows = Object.entries(v).map(([k, value]) => [
    f.fields[k],
    value || "—",
  ]);
  rows.push(
    ["Consent", "Accepted"],
    ["Attachments", files.map((file) => file.filename).join(", ") || "—"],
    [
      "Submitted (Asia/Dhaka)",
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Dhaka",
        dateStyle: "long",
        timeStyle: "long",
      }).format(new Date()),
    ],
  );
  const result = await send({
    from,
    to,
    cc: env.CONTACT_CC?.split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    replyTo: v.email,
    subject,
    text: rows.map(([k, value]) => k + ": " + value).join("\n"),
    html:
      "<table>" +
      rows
        .map(
          ([k, value]) =>
            "<tr><th align='left'>" +
            escapeHtml(k) +
            "</th><td>" +
            escapeHtml(value).replaceAll("\n", "<br>") +
            "</td></tr>",
        )
        .join("") +
      "</table>",
    attachments: files,
  });
  if (result.error || !result.data?.id) throw Error("delivery");
  console.info("success", result.data.id);
  if (env.SEND_ACKNOWLEDGEMENT === "true") {
    try {
      const ack = await send({
        from,
        to: v.email,
        subject: "Thank you for contacting Marinecare",
        text: "Thank you for your message. For urgent attendance call +880 1922 666111 or +880 1714 136110, 24/7.",
      });
      if (ack.error || !ack.data?.id) console.warn("failure");
      else console.info("success", ack.data.id);
    } catch {
      console.warn("failure");
    }
  }
}
