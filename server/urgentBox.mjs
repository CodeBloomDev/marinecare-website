import c from "../src/data/acknowledgement.json" with { type: "json" };
import {
  blue,
  body,
  heading,
  sans,
  small,
  table,
  tint,
} from "./emailLayout.mjs";

const phone = (number) => {
  const digits = number.replace(/\D/g, "");
  return (
    `<tr><td style="padding:12px 12px 0 0;${body}white-space:nowrap;"><a href="tel:+${digits}" style="color:${blue};font-weight:700;text-decoration:none;">${number}</a></td>` +
    `<td align="right" style="padding-top:12px;"><a href="https://wa.me/${digits}" style="display:inline-block;padding:9px 12px;border-radius:4px;background:${blue};color:#ffffff;${sans}font-size:14px;font-weight:700;text-decoration:none;">${c.chat}</a></td></tr>`
  );
};

// The 24/7 numbers, for visitors who cannot wait for a reply.
export const urgentBox = `${table} bgcolor="${tint}" style="margin-top:28px;background:${tint};border-radius:4px;"><tr><td style="padding:22px 20px;">
<h2 style="${heading}">${c.urgent}</h2>
<p style="margin:0;${small}">${c.urgentText}</p>
${table}>${c.phones.map(phone).join("")}</table>
</td></tr></table>`;
