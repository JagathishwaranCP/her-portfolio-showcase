import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact-schema";
import { contactContent } from "./site-content";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, subject, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject, message });
    if (error) {
      console.error("contact submission not stored", error.message);
      return { ok: false as const };
    }
    if (trap) return { ok: true as const }; // a bot: stored, not emailed

    const apiKey = process.env["RESEND_API_KEY"];
    const from = process.env["CONTACT_EMAIL_FROM"];
    const ownerEmail = contactContent.items.find((item) => item.id === "mail")?.value;
    const to = process.env["CONTACT_EMAIL_TO"] || ownerEmail;
    if (apiKey && from && to) {
      try {
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "Idempotency-Key": `contact-${id}`,
          },
          body: JSON.stringify({
            from,
            to: [to],
            reply_to: email,
            subject: "New message from your website contact form",
            text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
          }),
        });
        if (!response.ok) {
          console.error("owner notification failed", response.status);
        }
      } catch (notificationError) {
        console.error("owner notification failed", notificationError);
      }
    }
    return { ok: true as const };
  });
