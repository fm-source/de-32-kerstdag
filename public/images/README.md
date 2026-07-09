# Eigen fotografie & logo

Zet hier je eigen bestanden neer, met precies deze namen — de website
verwijst er al naar, dus zodra de bestanden hier staan, verschijnen ze
automatisch op de site:

| Bestandsnaam        | Gebruikt op                                  |
|----------------------|-----------------------------------------------|
| `logo.png`           | Menubalk (header) en footer                   |
| `hero.jpg`           | Achtergrondfoto bovenaan de homepage          |
| `wat-we-doen.jpg`    | Sectie "Wat is De 3e Kerstdag?" op de homepage |
| `over-ons.jpg`       | Ontstaansverhaal op de Over ons-pagina        |

Tips:
- `hero.jpg`: gebruik een liggende (landscape) foto, minimaal 1920×1080.
- `wat-we-doen.jpg` en `over-ons.jpg`: liggend of staand mag, ze worden
  automatisch bijgesneden.
- `logo.png`: gebruik een versie die goed leesbaar is op een donkergroene
  achtergrond (dus een lichte/gouden/crème variant), bij voorkeur met
  transparante achtergrond.
- Heb je een `.svg`-logo in plaats van `.png`? Hernoem het bestand dan naar
  `logo.svg` en vervang in `components/Header.js` en `components/Footer.js`
  de tekst `logo.png` door `logo.svg`.

Ontbreekt een van deze bestanden nog, dan toont de site gewoon een gebroken
afbeeldingsicoon op die ene plek — de rest van de pagina blijft normaal
werken. Voeg het bestand toe zodra je het hebt.
