import c from "../src/data/acknowledgement.json" with { type: "json" };
import { escapeHtml, multiline } from "./html.mjs";
import image from "./logo.json" with { type: "json" };

// Email apps ignore style sheets, so the brand tokens from src/theme/tokens.css are repeated inline.
export const blue = "#0b3c5d",
  tint = "#eff5f6";
const line = "#cbd5d8",
  muted = "#4e6068",
  pale = "#dbe5e8";
export const sans = "font-family:'Helvetica Neue',Arial,sans-serif;";
const serif = "font-family:Georgia,'Times New Roman',serif;font-weight:400;";
export const body = sans + "font-size:16px;line-height:1.6;color:#212c30;";
export const small =
  sans + "font-size:14px;line-height:1.6;color:" + muted + ";";
export const table =
  '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';
export const heading = `margin:0 0 8px;${serif}font-size:21px;color:${blue};`;

const row = ([label, value]) =>
  `<tr><th align="left" valign="top" width="34%" style="padding:12px 12px 12px 0;border-bottom:1px solid ${line};${small}font-weight:400;">${escapeHtml(label)}</th>` +
  `<td valign="top" style="padding:12px 0;border-bottom:1px solid ${line};${body}font-size:15px;word-break:break-word;">${multiline(value)}</td></tr>`;

const paragraph = (text) =>
  `<p style="margin:0 0 12px;${body}">${escapeHtml(text)}</p>`;

export const logo = {
  filename: "marinecare.png",
  content: image.png,
  contentId: "logo",
};

// The one branded layout for every email the site sends. `box` and `footnote` are HTML and text of ours.
export const emailHtml = ({
  title,
  preview,
  paragraphs,
  details,
  rows,
  note,
  box = "",
  footnote = "",
}) =>
  `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<meta name="color-scheme" content="light only">
<title>${title}</title>
</head>
<body style="margin:0;padding:0;background:${tint};">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preview)}</div>
${table} bgcolor="${tint}"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;">
<tr><td bgcolor="${blue}" style="padding:26px 21px;background:${blue};">
<img src="cid:logo" width="220" alt="${c.company}" style="display:block;border:0;${sans}font-size:18px;font-weight:700;color:#ffffff;">
</td></tr>
<tr><td style="padding:36px 32px 28px;">
<h1 style="margin:0 0 20px;${serif}font-size:29px;line-height:1.2;color:${blue};">${title}</h1>
${paragraphs.map(paragraph).join("")}
<h2 style="${heading}margin-top:28px;">${details}</h2>
${table} style="border-top:2px solid ${blue};">${rows.map(row).join("")}</table>
<p style="margin:16px 0 0;${small}">${note}</p>
${box}
</td></tr>
<tr><td bgcolor="${blue}" style="padding:24px 32px;background:${blue};${small}color:${pale};">
<strong style="color:#ffffff;">${c.company}</strong><br>${c.address}<br>
<a href="https://${c.site}/" style="color:#ffffff;">${c.site}</a>
</td></tr>
</table>
<p style="margin:16px 0 0;${small}font-size:12px;">${footnote}</p>
</td></tr></table>
</body>
</html>`;
