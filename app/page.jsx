import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Partners from '@/components/Partners'
import TheAccredianEdge from '@/components/TheAccredianEdge'
import Programs from '@/components/Programs'
import Stats from '@/components/Stats'
import Howwedeliver from '@/components/Howwedeliver'
import Testimonials from '@/components/Testimonials'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import FAQ from '@/components/FAQ'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Partners />
      <TheAccredianEdge />
      <Programs />
      <Stats />
      <Howwedeliver />
      <FAQ/>
      <Testimonials />
      <ContactForm />
      <Footer />
    </main>
  )
}
