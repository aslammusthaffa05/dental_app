import PageHero from '../components/PageHero'
import { branches } from '../data/clinic'

export default function Contact() {
  return (
    <div className="bg-background">
      <PageHero label="Contact Us" title="Book your visit at the branch closest to you." text="All numbers support both Call & WhatsApp." />
      <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">
        <div className="mx-auto grid max-w-[1800px] gap-8 lg:grid-cols-2">
          {branches.map((branch) => (
            <article key={branch.name} className="overflow-hidden bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="space-y-8 p-8 md:p-10">
                <h2 className="font-serif text-4xl font-light text-foreground">{branch.name}</h2>
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Address</span>
                  <p className="leading-relaxed text-foreground/80">{branch.address}</p>
                </div>
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Timings</span>
                  {branch.timings.map((time) => (
                    <p key={time} className="text-foreground/80">{time}</p>
                  ))}
                </div>
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Phone Numbers</span>
                  <div className="flex flex-wrap gap-4">
                    {branch.phones.map((phone) => (
                      <a key={phone.label} href={phone.href} className="inline-flex min-h-11 items-center text-foreground transition-colors duration-300 hover:text-accent">
                        {phone.label}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href={branch.whatsapp} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] px-5 py-3 text-sm uppercase tracking-[0.1em] text-white transition-transform duration-300 hover:-translate-y-0.5">
                    WhatsApp
                  </a>
                  <a href={branch.map} target="_blank" rel="noopener noreferrer" className="bg-primary px-5 py-3 text-sm uppercase tracking-[0.1em] text-primary-foreground transition-colors duration-300 hover:bg-brand-700">
                    Google Maps
                  </a>
                </div>
              </div>
              <iframe src={branch.embed} title={`${branch.name} Google Map`} className="h-[300px] w-full border-0 md:h-80" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
