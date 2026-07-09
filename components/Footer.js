import Link from "next/link";
import Image from "next/image";

const COLUMNS = [
  {
    title: "Initiatief",
    links: [
      { href: "/over-ons", label: "Over ons" },
      { href: "/impact", label: "Impact & transparantie" },
      { href: "/reglement", label: "Reglement" },
    ],
  },
  {
    title: "Doe mee",
    links: [
      { href: "/doe-mee", label: "Als horeca" },
      { href: "/sponsors", label: "Als partner" },
      { href: "/doneer", label: "Als donateur" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "/contact", label: "Contact & pers" },
      { href: "mailto:info@de3ekerstdag.nl", label: "info@de3ekerstdag.nl" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="max-w-content mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Image
              src="/images/logo.png"
              alt="De 3e Kerstdag"
              width={170}
              height={44}
              className="h-9 w-auto"
            />
            <p className="mt-4 text-cream/70 text-sm leading-relaxed max-w-xs">
              Omdat niemand alleen hoort te zijn. Een landelijke hospitality-beweging,
              georganiseerd door en voor de horeca.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="eyebrow-light mb-4">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/80 hover:text-gold transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline border-gold/20 mt-14 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-cream/50">
            © {new Date().getFullYear()} De 3e Kerstdag. Een initiatief van Q Hospitality
            Group, in samenwerking met Koninklijke Horeca Nederland.
          </p>
          <p className="text-xs text-cream/50">ANBI-status in aanvraag</p>
        </div>
      </div>
    </footer>
  );
}
