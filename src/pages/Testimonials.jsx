import { useState } from 'react'
import PageHero from '../components/PageHero'
import { Stars } from '../components/sections/TestimonialsCarousel'
import { testimonials } from '../data/clinic'

export default function Testimonials() {
  const [expanded, setExpanded] = useState({})

  return (
    <div className="bg-background">
      <PageHero
        label="Testimonials"
        title="Patient stories from two decades of trusted care."
        text="Verified patient feedback across checkups, fillings, whitening, braces, root canals, crowns, implants, and emergency care."
      />
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1800px]">
          <div className="columns-1 gap-8 md:columns-2 xl:columns-3">
            {testimonials.map((review, index) => (
              <article
                key={`${review.name}-${index}`}
                className="mb-8 break-inside-avoid border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8"
              >
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-lg font-semibold text-accent-foreground">{review.name.charAt(0)}</div>
                  <div>
                    <h2 className="font-sans text-sm font-semibold tracking-normal text-foreground">{review.name}</h2>
                    <span className="inline-flex items-center gap-1 text-xs text-emerald-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Verified
                    </span>
                  </div>
                </div>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <Stars rating={review.rating} className="text-base" />
                  <span className="bg-secondary px-3 py-1 text-xs text-muted-foreground">{review.treatment}</span>
                </div>
                <p className={`${expanded[index] ? '' : 'line-clamp-4'} text-sm leading-relaxed text-muted-foreground`}>{review.text}</p>
                {review.text.length > 170 && (
                  <button
                    type="button"
                    onClick={() => setExpanded((c) => ({ ...c, [index]: !c[index] }))}
                    className="mt-4 text-xs uppercase tracking-[0.15em] text-accent transition-colors duration-300 hover:text-foreground"
                  >
                    {expanded[index] ? 'Show less' : 'Read more'}
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
