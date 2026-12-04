import { useState } from 'react'
import { Link } from 'react-router-dom'
import { featuredReviews } from '../../data/clinic'

export function Stars({ rating, className = 'text-sm' }) {
  return (
    <span className={`${className} text-[#f4b400]`} aria-label={`${rating} out of 5 stars`}>
      {'\u2605'.repeat(rating)}
      {'\u2606'.repeat(5 - rating)}
    </span>
  )
}

export default function TestimonialsCarousel() {
  const cards = [...featuredReviews, ...featuredReviews]
  const [isTouching, setIsTouching] = useState(false)

  return (
    <section id="testimonials" className="overflow-hidden py-32 md:py-48">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-20">
        <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4">
              <span className="section-label">(05)</span>
              <div className="h-px w-8 bg-border" />
              <span className="section-label">Reviews</span>
            </div>
          </div>
          <div className="lg:col-span-10">
            <h2 className="section-title">Words from patients who trust their smiles with us</h2>
          </div>
        </div>
      </div>

      <div
        className="relative flex w-full overflow-x-auto overflow-y-hidden md:overflow-hidden"
        onTouchStart={() => setIsTouching(true)}
        onTouchEnd={() => setIsTouching(false)}
        onTouchCancel={() => setIsTouching(false)}
      >
        <div className="testimonial-track flex snap-x snap-mandatory gap-6 px-6 md:snap-none md:px-12 lg:px-20" style={{ animationPlayState: isTouching ? 'paused' : 'running' }}>
          {cards.map((review, index) => (
            <article
              key={`${review.name}-${index}`}
              className="w-[min(320px,calc(100vw-3rem))] shrink-0 snap-start border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:w-[420px]"
            >
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-lg font-semibold text-accent-foreground">{review.name.charAt(0)}</div>
                <div>
                  <h3 className="font-sans text-sm font-semibold tracking-normal text-foreground">{review.name}</h3>
                  <span className="text-xs text-emerald-600">Verified</span>
                </div>
              </div>
              <div className="mb-4 flex items-center justify-between gap-4">
                <Stars rating={review.rating} />
                <span className="bg-secondary px-3 py-1 text-xs text-muted-foreground">{review.treatment}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{review.text}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link to="/testimonials" className="text-sm uppercase tracking-[0.15em] text-accent transition-colors duration-300 hover:text-foreground">
          Read all testimonials
        </Link>
      </div>
    </section>
  )
}
