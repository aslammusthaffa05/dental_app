import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../../data/clinic'
import useInView from './useInView'

export default function ServicesShowcase() {
  const [ref, isVisible] = useInView(0.1)
  const [active, setActive] = useState(0)
  const featured = services.slice(0, 6)

  return (
    <section ref={ref} id="services" className="relative overflow-hidden bg-secondary py-32 md:py-48">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-20">
        <div className="mb-20 grid gap-16 md:mb-32 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateX(0)' : 'translateX(-20px)', transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}>
              <span className="section-label">(04)</span>
              <div className="h-px w-8 bg-border" />
              <span className="section-label">Services</span>
            </div>
          </div>
          <div className="lg:col-span-10">
            <h2 className="section-title" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.1s' }}>
              Comprehensive care for healthier, brighter smiles
            </h2>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="relative lg:col-span-8">
            <div className="relative aspect-[4/3] overflow-hidden bg-background">
              {featured.map((s, index) => (
                <div key={s.name} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: active === index ? 1 : 0 }}>
                  <img src={s.image} alt={s.name} loading={index === 0 ? 'eager' : 'lazy'} className="absolute inset-0 h-full w-full object-cover" />
                </div>
              ))}
              <div className="absolute right-6 top-6 bg-background/90 px-4 py-2 backdrop-blur-sm">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Featured Care</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-4">
            {featured.map((s, index) => (
              <button
                key={s.name}
                type="button"
                onClick={() => setActive(index)}
                className={`w-full p-6 text-left transition-all duration-500 md:p-8 ${active === index ? 'bg-background shadow-xl shadow-accent/10' : 'bg-background/50 hover:bg-background/70'}`}
                style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)', transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + index * 0.08}s` }}
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-foreground md:text-3xl">{s.name}</h3>
                    <p className="text-sm italic text-muted-foreground">Metro Dental Clinic</p>
                  </div>
                  <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: active === index ? '220px' : '0', opacity: active === index ? 1 : 0 }}>
                    <p className="pt-2 text-sm leading-relaxed text-foreground/70">{s.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-px flex-1 bg-border" />
                    <div className={`h-2 w-2 transition-all duration-500 ${active === index ? 'scale-125 bg-accent' : 'bg-border'}`} />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-16 text-center md:mt-24" style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s' }}>
          <Link to="/services" className="inline-flex bg-primary px-8 py-4 text-sm uppercase tracking-[0.15em] text-primary-foreground transition-colors duration-300 hover:bg-brand-700">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  )
}
