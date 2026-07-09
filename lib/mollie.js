import { createMollieClient } from "@mollie/api-client";

// Requires MOLLIE_API_KEY in your environment (test key starts with
// "test_", live key with "live_"). Get one at https://my.mollie.com
// after creating a (free) Mollie account and completing verification
// for your stichting.
export function getMollieClient() {
  if (!process.env.MOLLIE_API_KEY) {
    throw new Error(
      "MOLLIE_API_KEY ontbreekt. Zet 'm in .env.local (lokaal) of in Vercel " +
        "Project Settings → Environment Variables (productie)."
    );
  }
  return createMollieClient({ apiKey: process.env.MOLLIE_API_KEY });
}
