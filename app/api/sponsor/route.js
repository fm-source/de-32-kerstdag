import { NextResponse } from "next/server";
import { sendNotification } from "@/lib/email";

export async function POST(request) {
  const data = await request.json();

  if (!data?.email || !data?.bedrijf) {
    return NextResponse.json(
      { error: "Bedrijfsnaam en e-mail zijn verplicht." },
      { status: 400 }
    );
  }

  try {
    await sendNotification({
      subject: `Nieuwe sponsor-aanmelding: ${data.bedrijf}`,
      html: `
        <h2>Nieuwe sponsor-aanmelding</h2>
        <p><strong>Contactpersoon:</strong> ${data.naam || "-"}</p>
        <p><strong>Bedrijf:</strong> ${data.bedrijf}</p>
        <p><strong>E-mail:</strong> ${data.email}</p>
        <p><strong>Telefoon:</strong> ${data.telefoon || "-"}</p>
        <p><strong>Type samenwerking:</strong> ${data.categorie || "-"}</p>
        <p><strong>Toelichting:</strong> ${data.toelichting || "-"}</p>
      `,
    });
  } catch (err) {
    console.error("[sponsor-aanmelding] e-mail kon niet worden verstuurd:", err.message);
  }

  console.log("[sponsor-aanmelding]", data);

  return NextResponse.json({ ok: true });
}
