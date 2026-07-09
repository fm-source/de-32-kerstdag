import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Impact & transparantie",
  description:
    "Cijfers, financiële verantwoording en governance van De 3e Kerstdag.",
};

const STATS = [
  { value: "2.500+", label: "Gasten ontvangen" },
  { value: "50+", label: "Deelnemende locaties" },
  { value: "150+", label: "Betrokken partners" },
];

const ECOSYSTEEM = [
  { title: "De gasten", text: "Ontvangen een onvergetelijke, waardige kerstavond." },
  { title: "Maatschappelijke partners", text: "Zorgen voor een zorgvuldige en waardige selectie en uitnodiging van de juiste gasten." },
  { title: "Sponsoren & donateurs", text: "Financieren het initiatief, zodat de avond 100% kosteloos is." },
  { title: "Horecaondernemers", text: "Stellen hun locatie, keukenbrigade en bediening beschikbaar voor de ultieme beleving." },
];

const PUBLICATIES = [
  "Beleidsplan",
  "Bestuurssamenstelling",
  "Beloningsbeleid",
  "Jaarverslag",
  "Financiële verantwoording",
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact & transparantie"
        title="Je doneert niet aan een goed doel — je investeert in een traditie"
        intro="Lokale uitvoering, landelijke regie, 100% transparantie."
      />

      {/* Stats */}
      <section className="section bg-cream text-center">
        <div className="section-inner">
          <div className="grid sm:grid-cols-3 gap-12">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-5xl sm:text-6xl text-forest">{s.value}</p>
                <p className="mt-3 text-ink/60 tracking-wide uppercase text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosysteem */}
      <section className="section bg-forest text-cream">
        <div className="section-inner">
          <p className="eyebrow-light">Het ecosysteem in de praktijk</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
            Niemand betaalt. Niemand verdient.
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 gap-8">
            {ECOSYSTEEM.map((e) => (
              <div key={e.title} className="border-l-2 border-gold pl-6 py-1">
                <p className="font-serif text-xl">{e.title}</p>
                <p className="mt-2 text-cream/70 leading-relaxed">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Governance pyramide */}
      <section className="section bg-cream">
        <div className="section-inner">
          <p className="eyebrow">Governance & vertrouwen</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest">
            Hoe we borgen dat het klopt
          </h2>

          <div className="mt-14 max-w-2xl mx-auto space-y-3">
            <div className="bg-forest text-cream text-center py-6 px-4">
              <p className="font-serif text-lg">Landelijke coördinatie</p>
              <p className="text-cream/70 text-sm mt-1">
                Bewaakt de kernwaarden, merkidentiteit en kwaliteitsrichtlijnen
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="bg-forest-light text-cream text-center py-6 px-4">
                <p className="font-serif text-lg">Zero-profit model</p>
                <p className="text-cream/70 text-sm mt-1">
                  Alle inkomsten vloeien direct naar de locatiegebonden uitvoering
                </p>
              </div>
              <div className="bg-forest-light text-cream text-center py-6 px-4">
                <p className="font-serif text-lg">Transparantie</p>
                <p className="text-cream/70 text-sm mt-1">
                  Strikte scheiding van operationele en donatie-geldstromen
                </p>
              </div>
            </div>
            <div className="bg-gold-light/40 text-forest text-center py-6 px-4 border border-gold/50">
              <p className="font-serif text-lg">ANBI-status (in aanvraag)</p>
              <p className="text-forest/70 text-sm mt-1">
                Fiscale voordelen voor donateurs, gewaarborgd door externe controle
              </p>
            </div>
          </div>

          <p className="mt-12 text-center font-serif italic text-xl text-forest max-w-xl mx-auto">
            Je doneert niet aan een goed doel; je investeert in een professioneel
            bestuurde, landelijke traditie.
          </p>
        </div>
      </section>

      {/* ANBI publicaties */}
      <section className="section bg-cream-dark">
        <div className="section-inner grid lg:grid-cols-[1fr,1.3fr] gap-12">
          <div>
            <p className="eyebrow">ANBI-status</p>
            <h2 className="mt-4 font-serif text-3xl text-forest leading-tight">
              Verplichte publicaties
            </h2>
            <p className="mt-4 text-ink/70 leading-relaxed">
              Zodra de ANBI-status is toegekend, publiceren we onderstaande documenten
              op deze pagina, zoals wettelijk vereist.
            </p>
          </div>
          <ul className="space-y-3">
            {PUBLICATIES.map((p) => (
              <li
                key={p}
                className="flex items-center justify-between border-b border-forest/15 py-4"
              >
                <span className="text-forest font-medium">{p}</span>
                <span className="text-xs uppercase tracking-wide text-ink/40">
                  Binnenkort beschikbaar
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
