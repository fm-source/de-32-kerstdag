import Link from "next/link";
import Image from "next/image";
import { Wallet, Armchair, TrendingDown, HandHeart, UtensilsCrossed, ShieldCheck } from "lucide-react";

const REASONS = [
  {
    icon: Wallet,
    title: "Financiële beperkingen",
    text: "Geen ruimte voor een feestelijke viering.",
  },
  {
    icon: Armchair,
    title: "Sociale isolatie",
    text: "Het ontbreken van een netwerk of familie.",
  },
  {
    icon: TrendingDown,
    title: "Persoonlijke tegenslagen",
    text: "Onvoorziene omstandigheden die het dagelijks leven ontwrichten.",
  },
];

const STATS = [
  { value: "2.500+", label: "Gasten ontvangen" },
  { value: "50+", label: "Deelnemende locaties" },
  { value: "150+", label: "Betrokken partners" },
];

const CTAS = [
  {
    title: "Doneer",
    text: "Maak via een bijdrage direct een tafel of specifiek diner mogelijk.",
    href: "/doneer",
    cta: "Draag bij",
  },
  {
    title: "Doe mee als horeca",
    text: "Open je deuren op 27 december. Wij bieden de richtlijnen en merkidentiteit.",
    href: "/doe-mee",
    cta: "Meld je aan",
  },
  {
    title: "Word sponsor",
    text: "Verbind je bedrijf aan een landelijk initiatief met geloofwaardige impact.",
    href: "/sponsors",
    cta: "Word partner",
  },
];

const INITIATIEFNEMERS = [
  { naam: "Bas Tolmeijer & Francesco Monaco", org: "Q Hospitality Group — founding partij" },
  { naam: "Marijke Vuijk", org: "Koninklijke Horeca Nederland" },
  { naam: "Floris Licht", org: "DoubleTree by Hilton" },
  { naam: "Hospitality Management", org: "Uitgever" },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative bg-forest text-cream overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(198,164,108,0.18) 0%, rgba(198,164,108,0) 65%)",
          }}
        />
        <div className="relative section-inner section !pt-28 !pb-24 sm:!pt-40 sm:!pb-32 text-center flex flex-col items-center">
          <div className="ring-motif w-14 h-14 mb-8 flex items-center justify-center">
            <span className="font-serif text-gold text-lg">3</span>
          </div>
          <p className="eyebrow-light">Een landelijke hospitality-beweging</p>
          <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05]">
            De 3<span className="text-gold align-super text-2xl sm:text-3xl">e</span> Kerstdag
          </h1>
          <p className="mt-6 font-serif italic text-xl sm:text-2xl text-gold-light">
            Omdat niemand alleen hoort te zijn.
          </p>
          <p className="mt-8 text-cream/80 text-lg leading-relaxed max-w-xl">
            Op 27 december openen hotels en restaurants in heel Nederland hun deuren
            voor een bijzondere avond. Een avond waarop iedereen welkom is om aan te
            schuiven voor een volledig verzorgd diner.
          </p>
          <p className="mt-2 text-gold text-lg font-medium">Gratis. Warm. Zoals het hoort.</p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link href="/doneer" className="btn-gold">
              Doneer
            </Link>
            <Link href="/doe-mee" className="btn-outline-light">
              Doe mee als horeca
            </Link>
            <Link href="/sponsors" className="btn-outline-light">
              Word sponsor
            </Link>
          </div>
        </div>
      </section>

      {/* SECTIE 1 — Het idee */}
      <section className="section bg-cream">
        <div className="section-inner grid lg:grid-cols-[1fr,1.3fr] gap-12 lg:gap-20 items-start">
          <div>
            <p className="eyebrow">Een nieuwe traditie</p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest leading-tight">
              Ontstaan bij één diner. <br className="hidden sm:block" />
              Gegroeid tot een beweging.
            </h2>
          </div>
          <div className="space-y-5 text-ink/80 text-lg leading-relaxed">
            <p>
              Wat begon als een initiatief in Hotel Haarhuis in Arnhem, groeide uit tot
              iets groters: een extra kerstdag, voor mensen bij wie het niet
              vanzelfsprekend is om aan tafel te zitten tijdens de feestdagen.
            </p>
            <p>
              Steeds meer horecaondernemers sluiten zich aan. Samen laten we zien waar
              gastvrijheid echt voor staat.
            </p>
            <Link href="/over-ons" className="btn-ghost inline-block">
              Lees het ontstaansverhaal
            </Link>
          </div>
        </div>
      </section>

      {/* SECTIE 2 — Wat we doen */}
      <section className="section bg-forest text-cream">
        <div className="section-inner grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="eyebrow-light">Wat is De 3e Kerstdag?</p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl leading-tight">
              Dezelfde kwaliteit. <br />
              Dezelfde aandacht. Voor iedereen.
            </h2>
            <p className="mt-6 text-cream/75 text-lg leading-relaxed">
              Op 27 december organiseren deelnemende hotels en restaurants een
              volledig verzorgd diner voor mensen die het financieel of sociaal
              moeilijk hebben. Gasten worden uitgenodigd in samenwerking met
              organisaties zoals de Voedselbank.
            </p>
            <p className="mt-4 text-cream/75 text-lg leading-relaxed">
              Ze krijgen geen aangepaste versie. Maar dezelfde aandacht, kwaliteit en
              beleving als iedere andere gast.
            </p>
          </div>
          <div>
            <div className="relative w-full aspect-[4/3] mb-8 overflow-hidden">
              <Image
                src="/images/wat-we-doen.jpg"
                alt="Een gedekte tafel tijdens De 3e Kerstdag"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <ul className="space-y-5">
            {[
              { icon: UtensilsCrossed, text: "Volledig verzorgd diner — eten én drinken, geen budgetversie." },
              { icon: HandHeart, text: "Gastselectie via erkende organisaties zoals de Voedselbank." },
              { icon: ShieldCheck, text: "Niemand betaalt, niemand verdient — 100% transparant." },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-4 items-start border border-gold/20 p-5">
                <Icon className="text-gold shrink-0 mt-1" size={22} strokeWidth={1.5} />
                <p className="text-cream/85">{text}</p>
              </li>
            ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTIE 3 — Waarom dit nodig is */}
      <section className="section bg-cream">
        <div className="section-inner">
          <div className="text-center max-w-2xl mx-auto">
            <p className="eyebrow">Voor wie het niet vanzelfsprekend is</p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest leading-tight">
              De realiteit van de feestdagen
            </h2>
            <p className="mt-6 text-ink/75 text-lg leading-relaxed">
              Voor veel mensen zijn de feestdagen niet alleen warm en gezellig. Soms
              ontbreekt het aan geld. Soms aan gezelschap. Soms aan perspectief. De 3e
              Kerstdag is er om dat voor één avond te doorbreken.
            </p>
          </div>

          <div className="mt-16 grid sm:grid-cols-3 gap-8">
            {REASONS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="text-center px-4">
                <div className="ring-motif w-16 h-16 mx-auto flex items-center justify-center">
                  <Icon className="text-gold-dark" size={26} strokeWidth={1.5} />
                </div>
                <p className="mt-5 font-serif text-xl text-forest">{title}</p>
                <p className="mt-2 text-ink/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTIE 4 — Impact stats */}
      <section className="section bg-forest text-cream text-center">
        <div className="section-inner">
          <p className="eyebrow-light">Samen maken we het mogelijk</p>
          <div className="mt-12 grid sm:grid-cols-3 gap-12">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-serif text-5xl sm:text-6xl text-gold">{s.value}</p>
                <p className="mt-3 text-cream/70 tracking-wide uppercase text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-14 font-serif italic text-xl text-cream/80">
            Elke bijdrage, groot of klein, maakt een verschil.
          </p>
        </div>
      </section>

      {/* CTA cards */}
      <section className="section bg-cream">
        <div className="section-inner">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="eyebrow">Sluit je aan</p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest">
              Drie manieren om mee te doen
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {CTAS.map((c) => (
              <div
                key={c.title}
                className="border border-forest/15 p-8 flex flex-col justify-between hover:border-gold transition-colors"
              >
                <div>
                  <h3 className="font-serif text-2xl text-forest">{c.title}</h3>
                  <p className="mt-3 text-ink/70 leading-relaxed">{c.text}</p>
                </div>
                <Link href={c.href} className="btn-ghost mt-8 self-start">
                  {c.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Initiatiefnemers */}
      <section className="section bg-cream-dark">
        <div className="section-inner">
          <p className="eyebrow text-center">Initiatiefnemers</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest text-center">
            De 3e Kerstdag is een initiatief van
          </h2>
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {INITIATIEFNEMERS.map((p) => (
              <div key={p.naam} className="text-center border-t border-gold/40 pt-6">
                <p className="font-serif text-lg text-forest">{p.naam}</p>
                <p className="mt-1 text-sm text-ink/60">{p.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slot */}
      <section className="relative bg-forest text-cream text-center overflow-hidden">
        <div className="section-inner section !py-24">
          <p className="font-serif text-3xl sm:text-4xl leading-tight max-w-2xl mx-auto">
            Gastvrijheid is er voor iedereen.
            <br />
            Zeker tijdens de feestdagen.
          </p>
          <Link href="/doneer" className="btn-gold mt-10 inline-flex">
            Draag bij aan een avond die telt
          </Link>
        </div>
      </section>
    </>
  );
}
