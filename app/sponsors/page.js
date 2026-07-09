import PageHero from "@/components/PageHero";
import SimpleForm from "@/components/SimpleForm";
import { HeartHandshake, ShieldCheck, BookOpen, Users } from "lucide-react";

export const metadata = {
  title: "Word sponsor",
  description:
    "Als leverancier, producent of organisatie kun je De 3e Kerstdag op verschillende manieren ondersteunen.",
};

const WAAROM = [
  { icon: HeartHandshake, title: "Maatschappelijke impact", text: "Directe, tastbare verbetering van lokaal welzijn. Je investering gaat 100% naar de uitvoering van het diner." },
  { icon: ShieldCheck, title: "Geloofwaardige positionering", text: "Associatie met een high-end, professioneel en waardig merk, ver weg van cliché-liefdadigheid." },
  { icon: BookOpen, title: "Local storytelling", text: "Prachtige, authentieke verhalen en hoogwaardige content om te delen met uw eigen netwerk en medewerkers." },
  { icon: Users, title: "Het netwerk", text: "Onderdeel worden van een exclusief ecosysteem van top-ondernemers uit de Nederlandse hospitality." },
];

const CATEGORIEEN = [
  { title: "Horecaondernemers", text: "Hotels en restaurants die hun deuren willen openen en garant staan voor reguliere topkwaliteit." },
  { title: "Leveranciers", text: "Partners in food, dranken en services die in natura willen bijdragen aan de diners." },
  { title: "Financiële partners", text: "Bedrijven en fondsen die schaalvergroting, landelijke regie en lokale kosten mogelijk maken." },
  { title: "Media & ambassadeurs", text: "Partners die ons helpen het verhaal waardig, ingetogen maar krachtig te vertellen." },
];

export default function SponsorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Word partner"
        title="Niet commercieel, wel ten diepste betekenisvol"
        intro="Dit initiatief is alleen mogelijk dankzij partners die willen bijdragen — niet voor zichtbaarheid, maar omdat ze geloven in wat we samen neerzetten."
      />

      <section className="section bg-forest text-cream">
        <div className="section-inner">
          <p className="eyebrow-light">Waarom partners zich aansluiten</p>
          <div className="mt-10 grid sm:grid-cols-2 gap-8">
            {WAAROM.map(({ icon: Icon, title, text }) => (
              <div key={title} className="border border-gold/20 p-7">
                <Icon className="text-gold" size={24} strokeWidth={1.5} />
                <p className="mt-4 font-serif text-xl">{title}</p>
                <p className="mt-2 text-cream/70 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <div className="section-inner">
          <p className="eyebrow">Wie we zoeken</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest">
            Voor de landelijke uitrol
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIEEN.map((c) => (
              <div key={c.title} className="border border-forest/15 p-6">
                <p className="font-serif text-lg text-forest">{c.title}</p>
                <p className="mt-2 text-ink/70 text-sm leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream-dark" id="aanmelden">
        <div className="section-inner max-w-xl">
          <p className="eyebrow">Aanmelden</p>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-forest">
            Word partner van De 3e Kerstdag
          </h2>
          <p className="mt-4 text-ink/70">
            Vertel ons kort over jouw bedrijf en op welke manier je wilt bijdragen. We
            nemen persoonlijk contact op om de mogelijkheden te bespreken.
          </p>
          <div className="mt-10">
            <SimpleForm
              endpoint="/api/sponsor"
              submitLabel="Verstuur aanmelding"
              fields={[
                { name: "naam", label: "Contactpersoon", required: true },
                { name: "bedrijf", label: "Bedrijfsnaam", required: true },
                { name: "email", label: "E-mailadres", type: "email", required: true },
                { name: "telefoon", label: "Telefoonnummer", type: "tel" },
                {
                  name: "categorie",
                  label: "Type samenwerking",
                  type: "select",
                  required: true,
                  options: [
                    "Food & beverage",
                    "Entertainment",
                    "Financieel",
                    "Media & ambassadeur",
                    "Anders",
                  ],
                },
                { name: "toelichting", label: "Toelichting (optioneel)", type: "textarea" },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
