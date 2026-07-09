import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section bg-forest text-cream text-center min-h-[70vh] flex items-center">
      <div className="section-inner">
        <p className="eyebrow-light">404</p>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl">Deze pagina bestaat niet</h1>
        <p className="mt-4 text-cream/70">
          Misschien is de link verouderd, of heb je een typefout gemaakt.
        </p>
        <Link href="/" className="btn-gold mt-8 inline-flex">
          Terug naar de homepage
        </Link>
      </div>
    </section>
  );
}
