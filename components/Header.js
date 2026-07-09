"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV = [
  { href: "/over-ons", label: "Over ons" },
  { href: "/doe-mee", label: "Doe mee als horeca" },
  { href: "/doneer", label: "Doneer" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/impact", label: "Impact" },
  { href: "/reglement", label: "Reglement" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-forest/95 backdrop-blur supports-[backdrop-filter]:bg-forest/90 border-b border-gold/20">
      <div className="max-w-content mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="De 3e Kerstdag"
            width={170}
            height={44}
            className="h-9 sm:h-10 w-auto"
            priority
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-cream/80 hover:text-gold transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href="/doneer" className="btn-gold">
            Doneer
          </Link>
        </div>

        <button
          className="lg:hidden text-cream"
          aria-label={open ? "Sluit menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-forest border-t border-gold/20 px-6 py-8 flex flex-col gap-6">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-lg font-serif text-cream hover:text-gold transition-colors"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/doneer" className="btn-gold w-full mt-2" onClick={() => setOpen(false)}>
            Doneer
          </Link>
        </div>
      )}
    </header>
  );
}
