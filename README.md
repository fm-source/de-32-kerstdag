# De 3e Kerstdag — website

Next.js 14 (App Router) + Tailwind CSS. Gebaseerd op de aangeleverde branding,
tone-of-voice, homepage-copy, website-briefing en reglement.

## Paginastructuur

- `/` — Homepage
- `/over-ons` — Ontstaan, missie, visie, kernprincipes, tijdlijn
- `/doe-mee` — Horeca: do's & don'ts, voorwaarden, aanmeldformulier
- `/doneer` — Donatieflow (locatie of algemeen fonds)
- `/sponsors` — Sponsorcategorieën en aanmeldformulier
- `/impact` — Cijfers, governance, ANBI-publicaties
- `/reglement` — Publiek reglement
- `/contact` — Contact & pers

## Lokaal draaien

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deployen naar Vercel

1. Zet deze map in een git-repository (GitHub/GitLab/Bitbucket):
   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin <jouw-repo-url>
   git push -u origin main
   ```
2. Ga naar [vercel.com/new](https://vercel.com/new), importeer de repository.
3. Vercel herkent Next.js automatisch — geen extra configuratie nodig.
   Build command: `next build`, output: standaard `.next`.
4. Klik **Deploy**.

Je kunt ook direct vanaf je machine deployen met de Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Betalingen: Mollie (iDEAL) instellen

1. Maak een gratis account op [mollie.com](https://www.mollie.com) en rond de
   verificatie voor jullie stichting af (nodig voor live betalingen; testen
   kan al zonder).
2. Ga naar **Developers → API keys** en kopieer de **test API key**
   (begint met `test_`).
3. Kopieer `.env.example` naar `.env.local` en vul `MOLLIE_API_KEY` in.
4. `npm run dev` en test een donatie op `/doneer` — je wordt naar de
   Mollie-testomgeving gestuurd waar je een gesimuleerde iDEAL-betaling kan
   doen.
5. Zodra alles werkt: zet dezelfde variabele in **Vercel → Project →
   Settings → Environment Variables**, maar dan met de **live API key** uit
   Mollie (zichtbaar nadat verificatie is afgerond).
6. Test de webhook in productie: doe een kleine testdonatie en controleer in
   de Vercel-logs (`app/api/webhooks/mollie/route.js` logt elke statuswijziging)
   of de betaling als "betaald" binnenkomt.

De volledige flow zit al in de code:
`components/DonationFlow.js` → `app/api/donatie/route.js` (maakt de
Mollie-betaling aan) → donateur betaalt bij Mollie → Mollie roept
`app/api/webhooks/mollie/route.js` aan → donateur ziet `/doneer/bedankt`.

**Nog te doen:** in de webhook staat een `TODO` om de betaling weg te
schrijven naar een database of CRM zodra je die hebt gekozen — nu wordt hij
alleen gelogd.

## Formulieren: e-mailnotificaties via Resend instellen

1. Maak een gratis account op [resend.com](https://resend.com).
2. Voor productie: verifieer jullie eigen domein onder **Domains** (voeg de
   getoonde DNS-records toe bij je domeinregistrar). Tijdens ontwikkeling
   kun je zonder verificatie testen met hun gedeelde `onboarding@resend.dev`
   afzenderadres.
3. Maak onder **API Keys** een key aan en zet die in `.env.local` als
   `RESEND_API_KEY`.
4. Zet `NOTIFICATION_EMAIL` op het adres waar aanmeldingen binnen moeten
   komen (bijv. `info@de3ekerstdag.nl`).
5. Test de drie formulieren lokaal (`/doe-mee`, `/sponsors`, `/contact`) —
   je ontvangt bij een succesvolle inzending een e-mail.
6. Zet dezelfde variabelen in Vercel's Environment Variables voor productie.

Dit is een eenvoudige, directe koppeling (formulier → e-mail). Wil je
aanmeldingen ook automatisch in een CRM (HubSpot, Airtable, Pipedrive), dan
voeg je in dezelfde route-bestanden (`app/api/horeca`, `app/api/sponsor`,
`app/api/contact`) een extra `fetch` naar de API van dat CRM toe.

## Wat nog los staat

1. **Eigen fotografie & logo.** Zie `public/images/README.md` voor exacte
   instructies waar en hoe je die verwerkt.
2. **Live cijfers.** De statistieken (2.500+ gasten, 50+ locaties, 150+
   partners) staan nu als constanten in de pagina's — vervang door een echte
   databron zodra beschikbaar.
3. **Deelnemende locaties.** De lijst in `DonationFlow.js` is een placeholder
   — vul aan met bevestigde deelnemers.
4. **ANBI-documenten.** Zodra de ANBI-status is toegekend, plaats de
   verplichte documenten (beleidsplan, jaarverslag, etc.) op `/impact`.
5. **AVG/cookies.** Voeg een privacyverklaring en eventueel een
   cookiebanner toe zodra formulieren en analytics live staan.

## Merkidentiteit (samengevat)

- **Kleuren:** donkergroen `#0F2A24`, crème `#F7F4EF`, goud `#C6A46C`
- **Typografie:** Playfair Display (koppen), Inter (body) — geladen via
  `next/font/google`, geen extra installatie nodig
- **Tone of voice:** warm, waardig, professioneel, verbindend — nooit
  zielig of activistisch (zie `Branding.docx`)
