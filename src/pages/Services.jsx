import { useState } from 'react'
import PageHero from '../components/PageHero'
import { services } from '../data/clinic'

export default function Services() {
  const [activeService, setActiveService] = useState(null)

  return (
    <div className="bg-background">
      <PageHero
        label="Services"
        title="Complete dental care, delivered with precision and warmth."
        text="Explore preventive, restorative, cosmetic, orthodontic, laser, and implant dentistry services at Metro Dental Clinic."
      />
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto max-w-[1800px]">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.name}
                className="group relative overflow-hidden bg-card shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10"
                onClick={() => setActiveService((current) => (current === service.name ? null : service.name))}
              >
                <div className="relative aspect-[4/3] min-h-[200px] overflow-hidden bg-secondary">
                  <img src={service.image} alt={service.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  <div
                    className={`absolute inset-x-0 bottom-0 bg-primary/95 p-6 text-primary-foreground backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-0 group-focus-within:translate-y-0 ${
                      activeService === service.name ? 'translate-y-0' : 'translate-y-full'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{service.description}</p>
                  </div>
                </div>
                <div className="space-y-4 p-6 md:p-8">
                  <h2 className="font-serif text-2xl font-light text-foreground md:text-3xl">{service.name}</h2>
                  <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
