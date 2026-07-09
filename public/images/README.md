# Eigen fotografie toevoegen

Zet hier je eigen beeldmateriaal neer (geen stockfoto's — zie Logo & Design
brief: echte tafels, warm licht, mensen samen, details van borden/kaarsen).

Aanbevolen bestanden om te starten:

- `hero.jpg` — achtergrond voor de hero op de homepage (min. 1920×1080)
- `over-ons.jpg` — bij het ontstaansverhaal (Hotel Haarhuis)
- `wat-we-doen.jpg` — bij de sectie "Wat is De 3e Kerstdag?"
- `logo.svg` — jullie logo zodra dat klaar is uit het design-traject

## Hero-foto inzetten

Open `app/page.js` en vervang de radiale gradient-achtergrond van de hero
(`<div aria-hidden ... />` binnen de eerste `<section>`) door een
`next/image`, bijvoorbeeld:

```jsx
import Image from "next/image";

<section className="relative bg-forest text-cream overflow-hidden">
  <Image
    src="/images/hero.jpg"
    alt=""
    fill
    priority
    className="object-cover opacity-40"
  />
  <div className="relative section-inner ...">
    {/* bestaande hero-inhoud */}
  </div>
</section>
```

`fill` + `opacity-40` zorgt dat de tekst leesbaar blijft op donkergroen. Pas
de opacity aan naar smaak.

## Logo inzetten

Vervang in `components/Header.js` en `components/Footer.js` de tekstuele
naam:

```jsx
<Link href="/" ...>
  De 3<span className="text-gold align-super text-xs">e</span> Kerstdag
</Link>
```

door:

```jsx
import Image from "next/image";

<Link href="/" ...>
  <Image src="/images/logo.svg" alt="De 3e Kerstdag" width={160} height={40} />
</Link>
```
