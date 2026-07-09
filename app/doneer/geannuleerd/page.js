import Link from "next/link";

export const metadata = { title: "Donatie geannuleerd" };

export default function GeannuleerdPage() {
  return (
    <section className="section bg-cream text-center min-h-[70vh] flex items-center">
      <div className="section-inner max-w-lg mx-auto">
        <h1 className="font-serif text-4xl text-forest">Donatie geannuleerd</h1>
        <p className="mt-4 text-ink/70 leading-relaxed">
          Er is niets afgeschreven. Je kunt het opnieuw proberen wanneer je wilt.
        </p>
        <Link href="/doneer" className="btn-gold mt-8 inline-flex">
          Probeer opnieuw
        </Link>
      </div>
    </section>
  );
}
