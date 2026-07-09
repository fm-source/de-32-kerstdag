import PageHero from "@/components/PageHero";
import SimpleForm from "@/components/SimpleForm";
import Link from "next/link";
import { Check, X } from "lucide-react";

export const metadata = {
  title: "Doe mee als horeca",
  description:
    "De 3e Kerstdag is van en voor de horeca. Meld je hotel of restaurant aan voor 27 december.",
};

const DOS = [
  "Bied een volledig gratis diner aan (eten + drinken)",
  "Zorg voor een gelijkwaardige ervaring als reguliere gasten",
  "Werk samen met erkende organisaties (Voedselbank e.d.)",
  "Betrek personeel vrijwillig of betaald — nooit afhankelijk van fooi of giften",
  "Zorg voor een warme, feestelijke setting",
  "Communiceer respectvol — geen 'zielige doelgroep'-framing",
];

const DONTS = [
  "Geen gedeeltelijke betaling (zoals drankjes laten betalen)",
  "Geen 'budget-versie' van het menu",
  "Geen commerciële upsell of marketingacties richting gasten",
  "Geen winst maken op het event",
  "Geen selectie op basis van PR-waarde",
  "Geen exploitatie van gasten voor content zonder toestemming",
];

const VOORWAARDEN = [
  "Commitment aan de kernprincipes",
  "Capaciteit om een kwalitatief diner te leveren",
  "Lokale samenwerking met een maatschappelijke partij",
  "Rapportage achteraf (aantal gasten, uitvoering)",
];

export default function DoeMeePage() {
  return (
    <>
      <PageHero
        eyebrow="Doe mee als horeca"
        title="De 3e Kerstdag is van en voor de horeca"
        intro="Wil je meedoen? Dan vragen we één ding: bied je gasten dezelfde kwaliteit en aandacht als elke andere avond. Geen concessies. Geen uitzonderingen."
      />

      {/* Do's & Don'ts */}
      <section className="section bg-cream">
        <div className="section-inner grid lg:grid-cols-2 gap-10">
          <div className="border border-forest/15 p-8">
            <p className="eyebrow">Do&rsquo;s</p>
            <ul className="mt-5 space-y-4">
              {DOS.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check className="text-gold-dark shrink-0 mt-0.5" size={20} />
                  <span className="text-ink/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-forest/15 p-8">
            <p className="eyebrow">Don&rsquo;ts</p>
            <ul className="mt-5 space-y-4">
              {DONTS.map((item) => (
                <li key={item} className="flex gap-3">
                  <X className="text-forest/40 shrink-0 mt-0.5" size={20} />
                  <span className="text-ink/60">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Deelnamevoorwaarden */}
      <section className="section bg-forest text-cream">
        <div className="section-inner grid lg:grid-cols-[1fr,1.3fr] gap-12">
          <div>
            <p className="eyebrow-light">Deelnamevoorwaarden</p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl leading-tight">
              Wat we van deelnemende horeca verwachten
            </h2>
          </div>
          <ul className="space-y-4">
            {VOORWAARDEN.map((v, i) => (
              <li key={v} className="flex gap-4 border-b border-gold/20 pb-4">
                <span className="font-serif text-gold text-xl">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-cream/85 text-lg">{v}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="section-inner mt-10">
          <p className="text-cream/60 text-sm">
            Het volledige reglement, inclusief de financiële regels, is{" "}
            <Link href="/reglement" className="text-gold underline underline-offset-4">
              hier te lezen
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Aanmeldformulier */}
      <section className="section bg-cream" id="aanmelden">
        <div className="section-inner max-w-xl">
          <p className="eyebrow">Aanmelden</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest">
            Meld je hotel of restaurant aan
          </h2>
          <p className="mt-4 text-ink/70">
            We nemen na aanmelding persoonlijk contact met je op om de details en
            logistiek voor 27 december te bespreken.
          </p>

          <div className="mt-10">
            <SimpleForm
              endpoint="/api/horeca"
              submitLabel="Verstuur aanmelding"
              fields={[
                { name: "naam", label: "Contactpersoon", required: true },
                { name: "bedrijf", label: "Naam hotel / restaurant", required: true },
                { name: "email", label: "E-mailadres", type: "email", required: true },
                { name: "telefoon", label: "Telefoonnummer", type: "tel" },
                { name: "plaats", label: "Vestigingsplaats", required: true },
                {
                  name: "capaciteit",
                  label: "Geschatte capaciteit (aantal gasten)",
                  type: "text",
                },
                {
                  name: "toelichting",
                  label: "Toelichting (optioneel)",
                  type: "textarea",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
