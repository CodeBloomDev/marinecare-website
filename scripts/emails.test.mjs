import test from "node:test";
import assert from "node:assert/strict";
import c from "../src/data/acknowledgement.json" with { type: "json" };
import { office } from "../src/data/office.ts";
import { env, form, post, success, token } from "./contact-fixture.mjs";

const on = { ...env, SEND_ACKNOWLEDGEMENT: "true" };
async function sendAndRead(fields) {
  const data = form();
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  const mails = [];
  const send = async (mail) => (mails.push(mail), success());
  const r = await post(data, send, token, "application/json", on);
  assert.equal(r.status, 200);
  return mails;
}

test("the visitor gets back everything they sent, as text and HTML", async () => {
  const vessel = { kind: "instruction", vessel: "MV Example", imo: "1234567" };
  const [, mail] = await sendAndRead({ ...vessel, message: "Line 1\nLine 2" });
  assert.equal(mail.to, "test@example.test");
  assert.equal(mail.replyTo, env.CONTACT_TO);
  assert.equal(mail.subject, c.instruction + " | Marinecare");
  for (const part of ["MV Example", "1234567", "0123", "Survey request"])
    for (const version of [mail.html, mail.text])
      assert.ok(version.includes(part), part);
  assert.match(mail.html, /&lt;Firm&gt;/);
  assert.match(mail.html, /Line 1<br>Line 2/);
  assert.match(mail.html, /src="cid:logo"/);
  assert.equal(mail.attachments[0].contentId, "logo");
});

test("links reach the office but not the visitor's copy", async () => {
  const [enquiry, mail] = await sendAndRead({
    name: "www.spam.test",
    message: "See https://spam.test/offer now",
  });
  assert.match(enquiry.text, /https:\/\/spam\.test\/offer/);
  assert.doesNotMatch(mail.html + mail.text, /spam\.test/);
  assert.ok(mail.text.includes("See " + c.linkRemoved + " now"));
});

test("the office gets the same branded layout, with every field", async () => {
  const vessel = { kind: "instruction", vessel: "MV X", message: "A\nB" };
  const [enquiry] = await sendAndRead(vessel);
  const [again] = await sendAndRead(vessel);
  assert.match(enquiry.html, /src="cid:logo"/);
  assert.match(enquiry.html, /New survey request<\/h1>/);
  assert.match(enquiry.html, /A<br>B/);
  assert.match(enquiry.text, /^IMO number: —$/m);
  assert.doesNotMatch(enquiry.html, /Need urgent attendance/);
  const id = "X-Entity-Ref-ID";
  assert.notEqual(enquiry.headers[id], again.headers[id]);
});

test("an optional field left empty is not listed", async () => {
  const [, mail] = await sendAndRead({ kind: "instruction", vessel: "MV X" });
  assert.doesNotMatch(mail.text, /IMO/);
});

test("the email shows the same contact details as the website", () => {
  assert.deepEqual(c.phones, office.phones);
  assert.equal(c.company, office.name);
  assert.equal(c.address, office.address);
  assert.equal("https://" + c.site, office.url);
});
