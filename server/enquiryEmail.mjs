import e from "../src/data/enquiryEmail.json" with { type: "json" };
import { emailHtml, logo } from "./emailLayout.mjs";
import { emailRows, rowsText } from "./emailRows.mjs";

// The email that brings an enquiry to the office.
export function enquiryEmail({ instruction, values, files }) {
  const submitted = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    dateStyle: "long",
    timeStyle: "long",
  }).format(new Date());
  const rows = [
    ...emailRows({ instruction, values, files }).map(([label, value]) => [
      label,
      value || e.none,
    ]),
    e.terms,
    e.privacy,
    [e.submitted, submitted],
  ];
  return {
    replyTo: values.email,
    subject: instruction
      ? "[Survey request] " + values.vessel
      : "[General enquiry] " + values.name,
    // Gmail groups emails with the same subject and hides what they repeat, unless this differs.
    headers: { "X-Entity-Ref-ID": crypto.randomUUID() },
    text: rowsText(rows),
    html: emailHtml({
      title: instruction ? e.instruction : e.contact,
      preview: values.message.slice(0, 140),
      paragraphs: [e.intro],
      details: e.details,
      rows,
      note: e.reply,
    }),
    attachments: [...files, logo],
  };
}
