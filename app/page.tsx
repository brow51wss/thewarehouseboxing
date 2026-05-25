import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import Pillars from '@/components/Pillars'
import Programs from '@/components/Programs'
import About from '@/components/About'
import WhyUs from '@/components/WhyUs'
import Schedule from '@/components/Schedule'
import Trial from '@/components/Trial'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Modal from '@/components/Modal'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Pillars />
        <Programs />
        <About />
        <WhyUs />
        <Schedule />
        <Trial />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Modal />
    </>
  )
}
