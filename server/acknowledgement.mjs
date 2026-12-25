import c from "../src/data/acknowledgement.json" with { type: "json" };
import { emailHtml, logo } from "./emailLayout.mjs";
import { emailRows, rowsText } from "./emailRows.mjs";
import { urgentBox } from "./urgentBox.mjs";

// Anyone can type someone else's address into the form, so links in it are not passed on.
// shortcut: misses bare domains (example.com), add them if the form is abused.
const withoutLinks = (text) =>
  text.replace(/(?:https?:\/\/|www\.)\S+/gi, c.linkRemoved);

// The email that shows visitors what we received from them.
export function acknowledgement({ instruction, values, files }) {
  const title = instruction ? c.instruction : c.contact;
  const greeting = c.greeting + " " + withoutLinks(values.name) + ",";
  const rows = emailRows({ instruction, values, files })
    .filter(([, value]) => value)
    .map(([label, value]) => [label, withoutLinks(value)]);
  return {
    to: values.email,
    subject: title + " | Marinecare",
    html: emailHtml({
      title,
      preview: c.intro,
      paragraphs: [greeting, c.intro],
      details: c.details,
      rows,
      note: c.correct,
      box: urgentBox,
      footnote: c.notYou,
    }),
    text: [
      greeting,
      c.intro,
      rowsText(rows),
      c.correct,
      c.urgent + " " + c.urgentText + "\n" + c.phones.join("\n"),
      c.notYou,
      [c.company, c.address, c.site].join("\n"),
    ].join("\n\n"),
    attachments: [logo],
  };
}
