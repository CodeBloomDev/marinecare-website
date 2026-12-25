import { Resend } from "resend";
import { acknowledgement } from "./acknowledgement.mjs";
import { enquiryEmail } from "./enquiryEmail.mjs";

export async function deliver(enquiry, env, send) {
  const from = env.CONTACT_FROM,
    to = env.CONTACT_TO;
  if (!from || !to || !env.RESEND_API_KEY) throw Error("configuration");
  if (!send) {
    const resend = new Resend(env.RESEND_API_KEY);
    send = (m) => resend.emails.send(m);
  }
  const result = await send({
    from,
    to,
    cc: env.CONTACT_CC?.split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    ...enquiryEmail(enquiry),
  });
  if (result.error || !result.data?.id) throw Error("delivery");
  console.info("success", result.data.id);
  if (env.SEND_ACKNOWLEDGEMENT === "true") {
    try {
      const ack = await send({
        from,
        replyTo: to,
        ...acknowledgement(enquiry),
      });
      // The reason only: Resend's message can hold an address.
      if (ack.error || !ack.data?.id)
        console.warn("acknowledgement failure", ack.error?.name);
      else console.info("success", ack.data.id);
    } catch {
      console.warn("failure");
    }
  }
}
