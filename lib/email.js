import { Resend } from "resend";

// Requires RESEND_API_KEY in your environment. Create a free account at
// https://resend.com, verify a sending domain (or use their shared test
// domain while developing), then generate an API key.
export async function sendNotification({ subject, html }) {
  if (!process.env.RESEND_API_KEY) {
    console.warn(
      "[email] RESEND_API_KEY ontbreekt — e-mail wordt overgeslagen. " +
        "Zie lib/email.js voor setup-instructies."
    );
    return;
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const to = process.env.NOTIFICATION_EMAIL || "info@de3ekerstdag.nl";

  await resend.emails.send({
    // Tijdens ontwikkeling kun je Resend's gedeelde testdomein gebruiken;
    // vervang door bijv. "meldingen@de3ekerstdag.nl" zodra je domein
    // geverifieerd is in Resend.
    from: process.env.NOTIFICATION_FROM_EMAIL || "onboarding@resend.dev",
    to,
    subject,
    html,
  });
}
