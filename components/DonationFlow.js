"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

const BEDRAGEN = [15, 35, 75, 150];

// Placeholder — replace with the live list of confirmed participating locations.
const LOCATIES = [
  "Hotel Haarhuis — Arnhem",
  "Algemeen landelijk fonds",
];

export default function DonationFlow() {
  const [bestemming, setBestemming] = useState(LOCATIES[1]);
  const [bedrag, setBedrag] = useState(35);
  const [custom, setCustom] = useState("");
  const [status, setStatus] = useState("idle");

  const effectiveBedrag = custom ? Number(custom) : bedrag;

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/donatie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bestemming, bedrag: effectiveBedrag }),
      });
      const data = await res.json();
      if (!res.ok || !data.checkoutUrl) throw new Error(data.error || "failed");
      // Stuur de donateur door naar de Mollie-checkout (iDEAL/creditcard).
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div>
        <label htmlFor="bestemming" className="block text-sm text-cream/80 mb-2">
          Bestemming
        </label>
        <select
          id="bestemming"
          value={bestemming}
          onChange={(e) => setBestemming(e.target.value)}
          className="w-full bg-transparent border border-cream/30 px-4 py-3 text-cream focus:border-gold [&>option]:text-ink"
        >
          {LOCATIES.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm text-cream/80 mb-2">Bedrag</label>
        <div className="grid grid-cols-4 gap-2">
          {BEDRAGEN.map((b) => (
            <button
              type="button"
              key={b}
              onClick={() => {
                setBedrag(b);
                setCustom("");
              }}
              className={`py-3 border text-sm transition-colors ${
                bedrag === b && !custom
                  ? "border-gold bg-gold text-forest"
                  : "border-cream/30 text-cream hover:border-gold"
              }`}
            >
              €{b}
            </button>
          ))}
        </div>
        <input
          type="number"
          min="1"
          placeholder="Ander bedrag"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
          className="mt-3 w-full bg-transparent border border-cream/30 px-4 py-3 text-cream placeholder:text-cream/40 focus:border-gold"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-300">
          Er ging iets mis. Probeer het nogmaals of mail naar info@de3ekerstdag.nl.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading" || !effectiveBedrag}
        className="btn-gold w-full"
      >
        {status === "loading" && <Loader2 className="animate-spin" size={18} />}
        Doneer €{effectiveBedrag || 0}
      </button>
      <p className="text-xs text-cream/50">
        Je wordt doorgestuurd naar Mollie om veilig te betalen via iDEAL of
        creditcard.
      </p>
    </form>
  );
}
