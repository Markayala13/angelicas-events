import Navigation from '@/components/navigation'
import Hero from '@/components/hero'
import Services from '@/components/services'
import EventGallery from '@/components/event-gallery'
import Differentiator from '@/components/differentiator'
import Benefits from '@/components/benefits'
import VideoReview from '@/components/video-review'
import Features from '@/components/features'
import About from '@/components/about'
import Authority from '@/components/authority'
import Objections from '@/components/objections'
import WhoIsThisFor from '@/components/who-is-this-for'
import Testimonials from '@/components/testimonials'
import HowToBook from '@/components/how-to-book'
import Faq from '@/components/faq'
import Footer from '@/components/footer'

export default function Page() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Hero />

        <Services />

        {/* Section A: Event Gallery */}
        <EventGallery />

        <Differentiator />

        <Benefits />

        {/* Section B: Video Review */}
        <VideoReview />

        <Features />

        <About />

        <Authority />

        <Objections />

        <WhoIsThisFor />

        {/* Section C: Testimonials */}
        <Testimonials />

        <HowToBook />

        <Faq />
      </main>
      <Footer />
    </>
  )
}
