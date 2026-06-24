'use client'

import { motion } from 'framer-motion'
import { clipReveal, scaleIn, staggerContainer, VIEWPORT } from '@/lib/use-reveal'

const TESTIMONIALS = [
  {
    quote:
      "Amabilia took care of everything for my daughter's quinceañera. The buffet was amazing, the cake was exactly what we wanted, and DJ Lilo had everyone dancing all night. I didn't have to worry about a single thing. My daughter still talks about it.",
    author: 'María G.',
    event: 'Quinceañera in Panorama City',
  },
  {
    quote:
      "We almost hired three separate vendors for our wedding. So glad we didn't. Eventos Angelical handled the food, the bar, and the DJ all at once. Everything flowed perfectly and we actually got to enjoy our own wedding for once.",
    author: 'Jessica & Carlos R.',
    event: 'Wedding in Van Nuys',
  },
  {
    quote:
      "I called Amabilia two weeks before my husband's 50th birthday and she made it happen like it was nothing. Buffet, bartender, and DJ — all set up in our backyard. Our family is still asking who did the party. 100% calling her again.",
    author: 'Lupita M.',
    event: 'Birthday Party in North Hollywood',
  },
  {
    quote:
      "I only needed the cake and snack bar for my baby shower and Amabilia didn't push me to add anything else. She let me build exactly what I wanted. The cake was beautiful and the snacks were perfect. Simple, easy, no stress.",
    author: 'Stephanie V.',
    event: 'Baby Shower in Sylmar',
  },
  {
    quote:
      'My son graduated and we wanted to do something big in the backyard. Amabilia set up the buffet, the bar, and DJ Lilo brought the speakers and lights. It felt like a real venue but it was just our house. Best money we ever spent.',
    author: 'Roberto & Ana T.',
    event: 'Graduation Party in Sun Valley',
  },
]

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.25, 0.46, 0.45, 0.94] as number[],
    },
  },
}

function TestimonialCard({ testimonial }: { testimonial: (typeof TESTIMONIALS)[number] }) {
  return (
    <motion.article
      variants={cardVariant}
      className="testimonial-card group relative overflow-hidden rounded-[10px] bg-white p-8"
      style={{ border: '1px solid rgba(232, 160, 191, 0.25)' }}
    >
      <span
        className="pointer-events-none absolute left-6 top-4 select-none font-serif text-5xl italic leading-none"
        style={{ color: 'rgba(168, 85, 247, 0.18)' }}
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <p
        className="relative mt-8 font-sans text-base leading-relaxed"
        style={{ color: 'rgba(46, 34, 51, 0.75)' }}
      >
        {testimonial.quote}
      </p>

      <div
        className="my-6 h-px w-12"
        style={{ background: 'rgba(212, 168, 83, 0.40)' }}
        aria-hidden="true"
      />

      <div className="flex flex-col gap-1">
        <p className="font-serif text-base font-semibold" style={{ color: '#2E2233' }}>
          {testimonial.author}
        </p>
        <p className="font-sans text-sm" style={{ color: 'rgba(46, 34, 51, 0.50)' }}>
          {testimonial.event}
        </p>
      </div>
    </motion.article>
  )
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ background: '#FAF6F0' }}
      aria-label="Client testimonials"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Eyebrow */}
        <div className="overflow-hidden mb-3 text-center">
          <motion.p
            variants={clipReveal(0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-sans text-sm font-semibold uppercase tracking-[0.12em] inline-block"
            style={{ color: '#D4A853' }}
          >
            What People Say
          </motion.p>
        </div>

        {/* Heading */}
        <div className="overflow-hidden mb-14 text-center">
          <motion.h2
            variants={clipReveal(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-serif text-4xl font-bold text-balance inline-block md:text-5xl"
            style={{ color: '#2E2233' }}
          >
            Straight from Our Clients
          </motion.h2>
        </div>

        {/* Desktop: 3-column stagger */}
        <motion.div
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="hidden gap-4 md:grid md:grid-cols-3"
        >
          <div className="flex flex-col">
            <TestimonialCard testimonial={TESTIMONIALS[0]} />
          </div>
          <div className="flex flex-col gap-4">
            <TestimonialCard testimonial={TESTIMONIALS[1]} />
            <TestimonialCard testimonial={TESTIMONIALS[3]} />
          </div>
          <div className="flex flex-col gap-4">
            <TestimonialCard testimonial={TESTIMONIALS[2]} />
            <TestimonialCard testimonial={TESTIMONIALS[4]} />
          </div>
        </motion.div>

        {/* Mobile single column */}
        <motion.div
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex flex-col gap-4 md:hidden"
        >
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </motion.div>

        {/* Footer note */}
        <motion.p
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-12 text-center font-sans text-base"
          style={{ color: 'rgba(46, 34, 51, 0.50)' }}
        >
          More reviews on our Google and Facebook page
        </motion.p>
      </div>

      <style jsx>{`
        .testimonial-card {
          transition: box-shadow 0.3s ease, transform 0.3s ease;
        }
        .testimonial-card:hover {
          box-shadow: 0 8px 30px rgba(30, 10, 46, 0.08);
          transform: translateY(-4px);
        }
      `}</style>
    </section>
  )
}
