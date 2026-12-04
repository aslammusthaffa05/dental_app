import { branches } from '../../data/clinic'

export default function ContactPreview() {
  return (
    <section id="contact" className="relative overflow-hidden bg-secondary py-32 md:py-48">
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-20">
        <div className="mb-16 grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4">
              <span className="section-label">(07)</span>
              <div className="h-px w-8 bg-border" />
              <span className="section-label">Contact</span>
            </div>
          </div>
          <div className="lg:col-span-10">
            <h2 className="section-title">Visit Metro Dental Clinic in Kodambakkam or Mylapore</h2>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {branches.map((branch) => (
            <article key={branch.name} className="bg-background p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-10">
              <h3 className="mb-4 font-serif text-3xl font-light text-foreground">{branch.name}</h3>
              <p className="mb-6 leading-relaxed text-muted-foreground">{branch.address}</p>
              <div className="mb-8 space-y-2 text-sm text-foreground">
                {branch.phones.map((phone) => (
                  <a key={phone.label} href={phone.href} className="mr-4 inline-flex min-h-11 items-center transition-colors duration-300 hover:text-accent">
                    {phone.label}
                  </a>
                ))}
              </div>
              <a href={branch.map} target="_blank" rel="noopener noreferrer" className="inline-flex bg-primary px-6 py-3 text-sm uppercase tracking-[0.1em] text-primary-foreground transition-colors duration-300 hover:bg-brand-700">
                Get Directions
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
