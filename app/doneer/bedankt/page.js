import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata = { title: "Bedankt voor je donatie" };

export default function BedanktPage() {
  return (
    <section className="section bg-forest text-cream text-center min-h-[70vh] flex items-center">
      <div className="section-inner max-w-lg mx-auto">
        <CheckCircle2 className="text-gold mx-auto" size={40} />
        <h1 className="mt-6 font-serif text-4xl">Bedankt voor je bijdrage</h1>
        <p className="mt-4 text-cream/75 leading-relaxed">
          Je donatie is ontvangen. Zodra deze door Mollie is bevestigd, komt hij
          terecht bij de gekozen bestemming. Je ontvangt een betalingsbevestiging van
          je bank of creditcardmaatschappij.
        </p>
        <Link href="/" className="btn-gold mt-8 inline-flex">
          Terug naar de homepage
        </Link>
      </div>
    </section>
  );
}
