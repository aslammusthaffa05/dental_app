import Hero from '../components/sections/Hero'
import Stats from '../components/sections/Stats'
import Philosophy from '../components/sections/Philosophy'
import Process from '../components/sections/Process'
import ServicesShowcase from '../components/sections/ServicesShowcase'
import TestimonialsCarousel from '../components/sections/TestimonialsCarousel'
import DoctorSection from '../components/sections/DoctorSection'
import ContactPreview from '../components/sections/ContactPreview'

export default function Home() {
  return (
    <div className="bg-background">
      <Hero />
      <Stats />
      <Philosophy />
      <Process />
      <ServicesShowcase />
      <TestimonialsCarousel />
      <DoctorSection />
      <ContactPreview />
    </div>
  )
}
