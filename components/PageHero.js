export default function PageHero({ eyebrow, title, intro }) {
  return (
    <section className="relative bg-forest text-cream overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #C6A46C 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative section-inner section !py-24 sm:!py-32">
        {eyebrow && <p className="eyebrow-light">{eyebrow}</p>}
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.1] max-w-2xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 text-cream/75 text-lg leading-relaxed max-w-xl">{intro}</p>
        )}
      </div>
    </section>
  );
}
