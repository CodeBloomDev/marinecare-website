import test from "node:test";
import assert from "node:assert/strict";
import { attachments } from "../server/attachments.mjs";
import { pdf } from "./contact-fixture.mjs";
test("enforces 5 MB, file count, type and form restrictions", async () => {
  assert.equal((await attachments([pdf(5_000_000)], true)).length, 1);
  await assert.rejects(attachments([pdf(5_000_001)], true));
  await assert.rejects(attachments([pdf(8), pdf(8), pdf(8)], true));
  await assert.rejects(attachments([pdf(8)], false));
  await assert.rejects(attachments([new File(["invalid"], "photo.png")], true));
});
