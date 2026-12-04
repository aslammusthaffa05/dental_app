import PageHero from '../components/PageHero'
import { pricingData } from '../data/clinic'

export default function Pricing() {
  return (
    <div className="bg-background">
      <PageHero label="Pricing" title="Quality Dental Care Made Affordable!" text="Easy EMI payment options for your dental treatment with flexible tenure." />

      <section className="py-16 md:py-20 lg:py-24">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-20">
          <div className="mb-12 md:mb-16">
            <h2 className="text-pretty font-serif text-2xl font-light leading-[1.1] tracking-[-0.01em] text-foreground md:text-3xl lg:text-4xl">Easy EMI Options</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">No extra charges. Flexible tenure: 6 to 12 months. Quick &amp; simple process.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-4 pr-4 text-xs font-normal uppercase tracking-[0.2em] text-muted-foreground md:py-6">Treatment</th>
                  <th className="pb-4 pr-4 text-xs font-normal uppercase tracking-[0.2em] text-muted-foreground md:py-6">Tenure</th>
                  <th className="pb-4 text-xs font-normal uppercase tracking-[0.2em] text-muted-foreground md:py-6">EMI Starts From</th>
                </tr>
              </thead>
              <tbody>
                {pricingData.map((item, index) => (
                  <tr key={index} className="border-b border-border/50">
                    <td className="py-4 pr-4 text-base text-foreground md:py-6 md:text-lg">{item.treatment}</td>
                    <td className="py-4 pr-4 text-base text-muted-foreground md:py-6 md:text-lg">{item.tenure}</td>
                    <td className="py-4 text-base font-medium text-accent md:py-6 md:text-lg">{item.emi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-8 text-base italic text-muted-foreground md:text-lg">
            *Other major dental treatments will be covered with T&amp;C. EMI tenure available for 6 to 12 months. Eligibility checking will require PAN number and Aadhaar details.
          </p>
        </div>
      </section>

      <section className="px-4 py-12 md:px-8 md:py-16 lg:px-6 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <img src="/images/pricing iamge.png" alt="Dental treatment pricing list" loading="lazy" className="h-auto w-full shadow-lg" />
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-20">
        <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-20">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-foreground">Eligibility Checking</h3>
              <p className="text-base text-muted-foreground">Will require PAN number &amp; Aadhaar details</p>
            </div>
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-foreground">No Extra Charges</h3>
              <p className="text-base text-muted-foreground">Only treatment charges will be applicable</p>
            </div>
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-foreground">Book Your Appointment</h3>
              <p className="text-base text-muted-foreground">91768 24722 / 91766 24722</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
