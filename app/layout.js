import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.de3ekerstdag.nl"),
  title: {
    default: "De 3e Kerstdag — Omdat niemand alleen hoort te zijn",
    template: "%s — De 3e Kerstdag",
  },
  description:
    "Op 27 december openen horecaondernemers in heel Nederland hun deuren voor een volledig verzorgd, gratis diner. Een landelijke hospitality-beweging, geen liefdadigheidscampagne.",
  keywords: [
    "De 3e Kerstdag",
    "27 december",
    "horeca",
    "gastvrijheid",
    "eenzaamheid kerst",
    "gratis kerstdiner",
  ],
  openGraph: {
    title: "De 3e Kerstdag — Omdat niemand alleen hoort te zijn",
    description:
      "Een landelijke hospitality-beweging: op 27 december een volledig verzorgd, gratis diner voor wie het niet vanzelfsprekend heeft.",
    url: "https://www.de3ekerstdag.nl",
    siteName: "De 3e Kerstdag",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="nl" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:top-4 focus:left-4 focus:bg-gold focus:text-forest focus:px-4 focus:py-2"
        >
          Ga naar inhoud
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
