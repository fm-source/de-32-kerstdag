import PageHero from "@/components/PageHero";
import { Check, X } from "lucide-react";

export const metadata = {
  title: "Reglement",
  description: "Het reglement van De 3e Kerstdag: uitgangspunten, financiële regels en deelnamevoorwaarden.",
};

const DOS = [
  "Bied een volledig gratis diner aan (eten + drinken)",
  "Zorg voor een gelijkwaardige ervaring als reguliere gasten",
  "Werk samen met erkende organisaties (Voedselbank e.d.)",
  "Betrek personeel vrijwillig of betaald (maar niet afhankelijk van fooi/giften)",
  "Zorg voor een warme, feestelijke setting",
  "Communiceer respectvol (geen 'zielige doelgroep' framing)",
];

const DONTS = [
  "Geen gedeeltelijke betaling (zoals drankjes laten betalen)",
  "Geen 'budget-versie' van het menu",
  "Geen commerciële upsell of marketingacties richting gasten",
  "Geen winst maken op het event",
  "Geen selectie op basis van PR-waarde (doelgroep via partners)",
  "Geen exploitatie van gasten voor content (toestemming verplicht)",
];

export default function ReglementPage() {
  return (
    <>
      <PageHero
        eyebrow="Publiek toegankelijk"
        title="Reglement"
        intro="Do's & don'ts, financiële regels en deelnamevoorwaarden voor iedereen die betrokken is bij De 3e Kerstdag."
      />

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

      <section className="section bg-forest text-cream">
        <div className="section-inner grid sm:grid-cols-2 gap-12">
          <div>
            <p className="eyebrow-light">Financiële regels</p>
            <ul className="mt-5 space-y-4 text-cream/85 leading-relaxed">
              <li>— Donaties worden direct gekoppeld aan een deelnemer, of via het centrale fonds verdeeld.</li>
              <li>— Transparantie over besteding is verplicht.</li>
              <li>— Restgelden worden herverdeeld binnen het initiatief.</li>
            </ul>
          </div>
          <div>
            <p className="eyebrow-light">Deelnamevoorwaarden horeca</p>
            <ul className="mt-5 space-y-4 text-cream/85 leading-relaxed">
              <li>— Commitment aan de kernprincipes.</li>
              <li>— Capaciteit om een kwalitatief diner te leveren.</li>
              <li>— Lokale samenwerking met een maatschappelijke partij.</li>
              <li>— Rapportage achteraf (aantal gasten, uitvoering).</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="section-inner text-center max-w-xl mx-auto">
          <p className="text-ink/70">
            Vragen over het reglement? Neem contact op via{" "}
            <a href="mailto:info@de3ekerstdag.nl" className="text-gold-dark underline underline-offset-4">
              info@de3ekerstdag.nl
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
