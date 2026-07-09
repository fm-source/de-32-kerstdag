import PageHero from "@/components/PageHero";
import SimpleForm from "@/components/SimpleForm";
import { Mail, Newspaper } from "lucide-react";

export const metadata = {
  title: "Contact & pers",
  description: "Neem contact op met De 3e Kerstdag of download het perskit.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & pers"
        title="Neem contact met ons op"
        intro="Vragen, persverzoeken of samenwerkingen — we horen graag van je."
      />

      <section className="section bg-cream">
        <div className="section-inner grid lg:grid-cols-2 gap-16">
          <div>
            <div className="flex gap-4">
              <Mail className="text-gold-dark shrink-0" size={22} />
              <div>
                <p className="font-serif text-lg text-forest">Algemene vragen</p>
                <a
                  href="mailto:info@de3ekerstdag.nl"
                  className="text-ink/70 hover:text-gold-dark"
                >
                  info@de3ekerstdag.nl
                </a>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <Newspaper className="text-gold-dark shrink-0" size={22} />
              <div>
                <p className="font-serif text-lg text-forest">Pers</p>
                <p className="text-ink/70 mt-1 leading-relaxed">
                  Voor interviews, beeldmateriaal en achtergrondinformatie kun je
                  terecht bij ons perskit, of neem rechtstreeks contact op.
                </p>
                <span className="btn-outline-dark mt-4 inline-flex opacity-60 cursor-not-allowed">
                  Perskit (binnenkort beschikbaar)
                </span>
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">Stuur een bericht</p>
            <div className="mt-6">
              <SimpleForm
                endpoint="/api/contact"
                submitLabel="Verstuur bericht"
                fields={[
                  { name: "naam", label: "Naam", required: true },
                  { name: "email", label: "E-mailadres", type: "email", required: true },
                  {
                    name: "onderwerp",
                    label: "Onderwerp",
                    type: "select",
                    required: true,
                    options: ["Algemene vraag", "Pers", "Samenwerking", "Anders"],
                  },
                  { name: "bericht", label: "Bericht", type: "textarea", required: true },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
