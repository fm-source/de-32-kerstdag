import PageHero from "@/components/PageHero";
import Image from "next/image";

export const metadata = {
  title: "Over ons",
  description:
    "Het ontstaansverhaal van De 3e Kerstdag, onze missie, visie en kernprincipes.",
};

const PRINCIPES = [
  "Gratis voor gasten (100%)",
  "Niemand verdient eraan",
  "Kwaliteit = regulier niveau",
  "Samenwerking met erkende organisaties (zoals Voedselbank)",
  "Transparantie in geldstromen",
  "Lokale uitvoering, landelijke regie",
];

const VERGELIJKING = [
  { aspect: "De Setting", oud: "Buurthuizen of sporthallen.", nieuw: "High-end hotels en sfeervolle restaurants." },
  { aspect: "De Sfeer", oud: "Medelijden en noodhulp ('zielig').", nieuw: "Waardigheid, feest en bescheiden trots." },
  { aspect: "De Kwaliteit", oud: "Basisvoorzieningen en overschotten.", nieuw: "Premium kwaliteit, reguliere menukaarten, top-service." },
  { aspect: "De Focus", oud: "Focus op wat mensen missen.", nieuw: "Focus op een volwaardige beleving en verbinding." },
];

const TIJDLIJN = [
  { titel: "De Vonk", tekst: "Ontstaan bij Hotel Haarhuis (Arnhem). Q Hospitality Group investeert in een extra diner op 27 december." },
  { titel: "De Validatie", tekst: "Reguliere kerstgasten dragen vrijwillig bij; leveranciers sponsoren direct." },
  { titel: "De Uitvoering", tekst: "Samenwerking met de Voedselbank voor een respectvolle en doeltreffende selectie van gasten." },
  { titel: "Het Bewijs", tekst: "Structurele organisatie, aanwezigheid van de burgemeester, toenemende sponsoren en overweldigende media-aandacht." },
];

export default function OverOnsPage() {
  return (
    <>
      <PageHero
        eyebrow="Over het initiatief"
        title="Van lokaal initiatief naar landelijke traditie"
        intro="De 3e Kerstdag is ontstaan vanuit één simpele overtuiging: tijdens de feestdagen hoort niemand alleen te zijn."
      />

      {/* Ontstaan */}
      <section className="section bg-cream">
        <div className="section-inner grid lg:grid-cols-[1fr,1.3fr] gap-12 lg:gap-20">
          <div>
            <p className="eyebrow">Het ontstaan</p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest leading-tight">
              Hotel Haarhuis, Arnhem
            </h2>
            <div className="relative w-full aspect-[4/5] mt-8 overflow-hidden">
              <Image
                src="/images/over-ons.jpg"
                alt="Het ontstaan van De 3e Kerstdag bij Hotel Haarhuis"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="space-y-5 text-ink/80 text-lg leading-relaxed">
            <p>
              Het initiatief is ontstaan bij Hotel Haarhuis in Arnhem, waar Q
              Hospitality Group een extra diner organiseerde op 27 december voor
              mensen die het financieel of sociaal moeilijk hebben.
            </p>
            <p>Dit werd mede mogelijk gemaakt door:</p>
            <ul className="space-y-2 list-none">
              {[
                "vrijwillige bijdragen van reguliere kerstgasten",
                "sponsoring door leveranciers",
                "eigen investering van Q Hospitality Group",
                "samenwerking met de Voedselbank voor doelgroepselectie",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="text-gold-dark">—</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p>Het succes leidde tot groeiende bekendheid, structurele organisatie, betrokkenheid van lokale stakeholders, aanwezigheid van de burgemeester en toenemende sponsor- en donatiestromen.</p>
          </div>
        </div>
      </section>

      {/* Missie & Visie */}
      <section className="section bg-forest text-cream">
        <div className="section-inner grid sm:grid-cols-2 gap-12">
          <div>
            <p className="eyebrow-light">Missie</p>
            <p className="mt-4 font-serif text-2xl sm:text-3xl leading-snug">
              Een nieuwe landelijke traditie creëren waarin de horeca samen zorgt dat
              niemand zich buitengesloten voelt tijdens de feestdagen.
            </p>
          </div>
          <div>
            <p className="eyebrow-light">Visie — binnen 3 tot 5 jaar</p>
            <ul className="mt-4 space-y-3 text-cream/85 text-lg">
              <li>— Landelijke dekking (alle grote steden en regio&apos;s)</li>
              <li>— Deelname van honderden horecaondernemers</li>
              <li>— Structurele samenwerking met maatschappelijke organisaties</li>
              <li>— Een herkenbaar en gerespecteerd nationaal initiatief</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Kernprincipes */}
      <section className="section bg-cream">
        <div className="section-inner">
          <p className="eyebrow text-center">Kernprincipes</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest text-center">
            Waar we nooit van afwijken
          </h2>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRINCIPES.map((p, i) => (
              <div key={p} className="border border-forest/15 p-6">
                <span className="font-serif text-gold-dark text-2xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-forest leading-snug">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paradigmaverschuiving */}
      <section className="section bg-cream-dark">
        <div className="section-inner">
          <p className="eyebrow">De paradigmaverschuiving</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest">
            Geen liefdadigheidscampagne, maar een hospitality-beweging
          </h2>

          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr>
                  <th className="text-left font-sans text-sm uppercase tracking-wide text-ink/50 pb-4 pr-6 w-1/4">
                    &nbsp;
                  </th>
                  <th className="text-left font-sans text-sm uppercase tracking-wide text-ink/50 pb-4 pr-6">
                    Traditionele liefdadigheid
                  </th>
                  <th className="text-left font-serif text-lg text-forest pb-4 bg-gold-light/40 px-4">
                    De 3e Kerstdag
                  </th>
                </tr>
              </thead>
              <tbody>
                {VERGELIJKING.map((row) => (
                  <tr key={row.aspect} className="border-t border-forest/10">
                    <td className="py-5 pr-6 font-medium text-forest">{row.aspect}</td>
                    <td className="py-5 pr-6 text-ink/50">{row.oud}</td>
                    <td className="py-5 px-4 text-forest bg-gold-light/20">{row.nieuw}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Tijdlijn */}
      <section className="section bg-cream">
        <div className="section-inner">
          <p className="eyebrow">Bewezen concept</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest">
            Van lokaal initiatief naar bewezen concept
          </h2>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {TIJDLIJN.map((step, i) => (
              <div key={step.titel} className="relative pt-8 border-t-2 border-gold">
                <span className="absolute -top-3 left-0 w-6 h-6 rounded-full bg-gold" />
                <p className="font-serif text-xl text-forest">{step.titel}</p>
                <p className="mt-2 text-ink/70 text-sm leading-relaxed">{step.tekst}</p>
              </div>
            ))}
          </div>

          <p className="mt-16 text-center font-serif italic text-xl text-forest">
            Het succes in Arnhem bewijst: de bereidheid in de sector en maatschappij is
            enorm.
          </p>
        </div>
      </section>

      {/* Initiatiefnemers detail */}
      <section className="section bg-forest text-cream">
        <div className="section-inner">
          <p className="eyebrow-light">Initiatiefnemers</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
            De mensen achter De 3e Kerstdag
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 gap-8">
            {[
              { naam: "Q Hospitality Group", detail: "Bas Tolmeijer & Francesco Monaco — founding partij" },
              { naam: "Marijke Vuijk", detail: "Koninklijke Horeca Nederland" },
              { naam: "Floris Licht", detail: "DoubleTree by Hilton" },
              { naam: "Hospitality Management", detail: "Uitgever" },
            ].map((p) => (
              <div key={p.naam} className="border border-gold/25 p-6">
                <p className="font-serif text-xl">{p.naam}</p>
                <p className="mt-1 text-cream/70 text-sm">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
