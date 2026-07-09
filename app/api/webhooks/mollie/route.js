import { NextResponse } from "next/server";
import { getMollieClient } from "@/lib/mollie";

// Mollie calls this URL (server-to-server) after every payment status change.
// It does NOT include payment details in the request body other than the id —
// you always re-fetch the payment from Mollie to get the trusted status.
export async function POST(request) {
  const form = await request.formData();
  const paymentId = form.get("id");

  if (!paymentId) {
    return NextResponse.json({ error: "Geen payment id" }, { status: 400 });
  }

  try {
    const mollie = getMollieClient();
    const payment = await mollie.payments.get(paymentId);

    if (payment.isPaid()) {
      // TODO: markeer de donatie als betaald in je database/CRM,
      // bijv. via payment.metadata.bestemming en payment.amount.value.
      console.log("[mollie] betaald:", payment.amount, payment.metadata);
    } else if (payment.isCanceled() || payment.isExpired() || payment.isFailed()) {
      console.log("[mollie] niet voltooid:", payment.status);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[mollie webhook] fout:", err.message);
    return NextResponse.json({ error: "Kon betaling niet verifiëren" }, { status: 500 });
  }
}
