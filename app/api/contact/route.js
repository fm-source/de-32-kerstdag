import { NextResponse } from "next/server";
import { sendNotification } from "@/lib/email";

export async function POST(request) {
  const data = await request.json();

  if (!data?.email || !data?.bericht) {
    return NextResponse.json(
      { error: "E-mail en bericht zijn verplicht." },
      { status: 400 }
    );
  }

  try {
    await sendNotification({
      subject: `Nieuw contactbericht: ${data.onderwerp || "Algemeen"}`,
      html: `
        <h2>Nieuw contactbericht</h2>
        <p><strong>Naam:</strong> ${data.naam || "-"}</p>
        <p><strong>E-mail:</strong> ${data.email}</p>
        <p><strong>Onderwerp:</strong> ${data.onderwerp || "-"}</p>
        <p><strong>Bericht:</strong><br/>${(data.bericht || "").replace(/\n/g, "<br/>")}</p>
      `,
    });
  } catch (err) {
    console.error("[contact-bericht] e-mail kon niet worden verstuurd:", err.message);
  }

  console.log("[contact-bericht]", data);

  return NextResponse.json({ ok: true });
}
