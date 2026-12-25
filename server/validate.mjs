import f from "../src/data/form.json" with { type: "json" };
import { FormError } from "./security.mjs";
import { attachments } from "./attachments.mjs";
export async function validate(form) {
  const kind = form.get("kind"),
    instruction = kind === "instruction";
  if (!instruction && kind !== "contact")
    throw new FormError("Choose an enquiry or instruction.");
  if (form.get("website") || form.get("consent") !== "yes")
    throw new FormError(
      "Tick the Terms and Privacy box and submit the form again.",
    );
  const keys = [...f.common, ...(instruction ? f.instruction : []), "message"],
    values = {};
  for (const key of keys) {
    const entries = form.getAll(key),
      value = entries[0] ?? "";
    if (
      typeof value !== "string" ||
      entries.length > 1 ||
      (!value.trim() && key !== "imo") ||
      value.length > f.limits[key] ||
      (key !== "message" && /[\r\n\u0000]/.test(value))
    )
      throw new FormError("Check the field: " + f.fields[key] + ".");
    values[key] = value.trim();
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(values.email))
    throw new FormError("Enter a valid email address.");
  if (values.imo && !/^\d{7}$/.test(values.imo))
    throw new FormError("IMO must contain seven digits.");
  return {
    instruction,
    values,
    files: await attachments(form.getAll("files"), instruction),
  };
}
