import PageHero from "@/components/PageHero";
import DonationFlow from "@/components/DonationFlow";
import { ShieldCheck, Repeat, Eye } from "lucide-react";

export const metadata = {
  title: "Doneer",
  description:
    "Draag bij aan een volledig verzorgde avond. Kies een specifieke locatie of het landelijke fonds.",
};

const REGELS = [
  {
    icon: ShieldCheck,
    title: "Alleen deelnemende horeca",
    text: "Je kunt alleen een locatie kiezen die daadwerkelijk meedoet aan De 3e Kerstdag.",
  },
  {
    icon: Repeat,
    title: "Bij uitval herverdeeld",
    text: "Gaat een locatie onverhoopt niet door, dan wordt jouw bijdrage ingezet voor andere deelnemende restaurants.",
  },
  {
    icon: Eye,
    title: "Volledige transparantie",
    text: "Besteding van donaties is inzichtelijk. Niemand verdient aan dit initiatief.",
  },
];

export default function DoneerPage() {
  return (
    <>
      <PageHero
        eyebrow="Doneer"
        title="Draag bij aan een avond die telt"
        intro="Met jouw bijdrage help je een volledige avond mogelijk te maken. Je kiest zelf: een specifieke locatie, of het landelijke initiatief."
      />

      <section className="section bg-cream">
        <div className="section-inner grid lg:grid-cols-[1.1fr,1fr] gap-16">
          <div>
            <p className="eyebrow">Belangrijk om te weten</p>
            <div className="mt-6 space-y-6">
              {REGELS.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <div className="ring-motif w-11 h-11 shrink-0 flex items-center justify-center">
                    <Icon className="text-gold-dark" size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-serif text-lg text-forest">{title}</p>
                    <p className="mt-1 text-ink/70 leading-relaxed">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 border-t border-gold/30 pt-8">
              <p className="text-ink/60 text-sm leading-relaxed">
                De 3e Kerstdag heeft ANBI-status in aanvraag. Zodra deze is toegekend,
                zijn donaties fiscaal aftrekbaar. We publiceren beleidsplan,
                bestuurssamenstelling, beloningsbeleid, jaarverslag en financiële
                verantwoording zoals wettelijk vereist — te vinden op de{" "}
                <a href="/impact" className="text-gold-dark underline underline-offset-4">
                  impact- en transparantiepagina
                </a>
                .
              </p>
            </div>
          </div>

          <div className="bg-forest text-cream p-8 sm:p-10">
            <p className="eyebrow-light">Doneer nu</p>
            <h2 className="mt-3 font-serif text-2xl">Kies je bijdrage</h2>
            <div className="mt-8">
              <DonationFlow />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
