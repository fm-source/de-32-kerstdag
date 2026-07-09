import { NextResponse } from "next/server";
import { sendNotification } from "@/lib/email";

export async function POST(request) {
  const data = await request.json();

  if (!data?.email || !data?.naam) {
    return NextResponse.json({ error: "Naam en e-mail zijn verplicht." }, { status: 400 });
  }

  try {
    await sendNotification({
      subject: `Nieuwe horeca-aanmelding: ${data.bedrijf || data.naam}`,
      html: `
        <h2>Nieuwe horeca-aanmelding</h2>
        <p><strong>Contactpersoon:</strong> ${data.naam}</p>
        <p><strong>Hotel/restaurant:</strong> ${data.bedrijf || "-"}</p>
        <p><strong>E-mail:</strong> ${data.email}</p>
        <p><strong>Telefoon:</strong> ${data.telefoon || "-"}</p>
        <p><strong>Plaats:</strong> ${data.plaats || "-"}</p>
        <p><strong>Capaciteit:</strong> ${data.capaciteit || "-"}</p>
        <p><strong>Toelichting:</strong> ${data.toelichting || "-"}</p>
      `,
    });
  } catch (err) {
    console.error("[horeca-aanmelding] e-mail kon niet worden verstuurd:", err.message);
    // De aanmelding blijft geldig ontvangen, ook als de mail faalt.
  }

  console.log("[horeca-aanmelding]", data);

  return NextResponse.json({ ok: true });
}
