/** Shared hero block used by Services, Pricing, Testimonials and Contact (same as the Metro website). */
export default function PageHero({ label, title, text }) {
  return (
    <section className="relative overflow-hidden bg-secondary px-6 pb-20 pt-36 md:px-12 md:pt-44 lg:px-20">
      <div className="mx-auto max-w-[1800px]">
        <div className="flex items-center gap-4">
          <span className="section-label">{label}</span>
          <div className="h-px w-12 bg-border" />
        </div>
        <h1 className="page-hero-title">{title}</h1>
        {text && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{text}</p>}
      </div>
    </section>
  )
}
