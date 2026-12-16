import { FormError } from "./security.mjs";
const types = {
  pdf: ["application/pdf", "255044462d"],
  jpg: ["image/jpeg", "ffd8ff"],
  jpeg: ["image/jpeg", "ffd8ff"],
  png: ["image/png", "89504e470d0a1a0a"],
  docx: [
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "504b0304",
  ],
};
function wordPackage(b) {
  // Inspect the ZIP central directory without inflating untrusted document content.
  const end = b.lastIndexOf(Buffer.from("504b0506", "hex"));
  if (end < 0 || end + 22 > b.length) return false;
  let offset = b.readUInt32LE(end + 16);
  const names = new Set();
  while (offset + 46 <= end && b.readUInt32LE(offset) === 0x02014b50) {
    const length = b.readUInt16LE(offset + 28);
    names.add(b.toString("utf8", offset + 46, offset + 46 + length));
    offset +=
      46 + length + b.readUInt16LE(offset + 30) + b.readUInt16LE(offset + 32);
  }
  return (
    offset === end &&
    names.has("[Content_Types].xml") &&
    names.has("word/document.xml")
  );
}
export async function attachments(inputs, instruction) {
  const files = inputs.filter((f) => typeof f === "string" || f.name || f.size);
  if (files.length > 2 || (!instruction && files.length))
    throw new FormError("Only instructions may include up to two attachments.");
  if (files.reduce((n, f) => n + (f.size || 0), 0) > 5_000_000)
    throw new FormError("Attachments exceed the 5 MB limit.", 413);
  return Promise.all(
    files.map(async (file) => {
      if (typeof file === "string") throw new FormError("Invalid attachment.");
      const ext = file.name.split(".").at(-1).toLowerCase(),
        type = Object.hasOwn(types, ext) && types[ext];
      const data = Buffer.from(await file.arrayBuffer());
      if (
        !type ||
        !data
          .subarray(0, type[1].length / 2)
          .equals(Buffer.from(type[1], "hex")) ||
        (file.type &&
          file.type !== "application/octet-stream" &&
          file.type !== type[0]) ||
        (ext === "docx" && !wordPackage(data))
      )
        throw new FormError(
          "Attach a PDF, JPG, PNG or DOCX file matching its extension.",
        );
      return {
        filename: file.name.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(-120),
        content: data.toString("base64"),
        contentType: type[0],
      };
    }),
  );
}
