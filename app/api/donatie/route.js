import { NextResponse } from "next/server";
import { getMollieClient } from "@/lib/mollie";

export async function POST(request) {
  const { bedrag, bestemming } = await request.json();

  const amount = Number(bedrag);
  if (!amount || amount <= 0 || !bestemming) {
    return NextResponse.json(
      { error: "Bedrag en bestemming zijn verplicht." },
      { status: 400 }
    );
  }

  const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL;

  try {
    const mollie = getMollieClient();

    const payment = await mollie.payments.create({
      amount: {
        currency: "EUR",
        // Mollie expects a string with exactly two decimals
        value: amount.toFixed(2),
      },
      description: `Donatie De 3e Kerstdag — ${bestemming}`,
      redirectUrl: `${origin}/doneer/bedankt`,
      cancelUrl: `${origin}/doneer/geannuleerd`,
      webhookUrl: `${origin}/api/webhooks/mollie`,
      metadata: { bestemming },
    });

    return NextResponse.json({ checkoutUrl: payment.getCheckoutUrl() });
  } catch (err) {
    console.error("[mollie] kon betaling niet aanmaken:", err.message);
    return NextResponse.json(
      { error: "Betaling kon niet worden gestart. Probeer het later opnieuw." },
      { status: 500 }
    );
  }
}
