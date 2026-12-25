import f from "../src/data/form.json" with { type: "json" };
import e from "../src/data/enquiryEmail.json" with { type: "json" };

// What the visitor sent, as [label, value] pairs. Fields left empty have an empty value.
export const emailRows = ({ instruction, values, files }) => [
  [f.kind, instruction ? f.surveyRequest : f.general],
  ...Object.entries(values).map(([key, value]) => [
    f.fields[key].replace(" (optional)", ""),
    value,
  ]),
  [e.attachments, files.map((file) => file.filename).join(", ")],
];
export const rowsText = (rows) =>
  rows.map(([label, value]) => label + ": " + value).join("\n");
