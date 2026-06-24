'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { clipReveal, fadeUp, staggerContainer, staggerItem, VIEWPORT } from '@/lib/use-reveal'

const SERVICES = [
  { name: 'Buffet', desc: 'Full service for events of any size' },
  { name: 'Custom Cakes', desc: 'Birthdays, quinceañeras, weddings and more' },
  { name: 'Snack Bar & Bartender', desc: 'Drinks and bites for your guests' },
  { name: 'DJ Lilo', desc: 'Music, lights and entertainment' },
  { name: 'Mix & Match', desc: 'No minimums, no forced bundles' },
]

export default function Services() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="servicios"
      aria-labelledby="servicios-heading"
      className="py-28 md:py-36"
      style={{ background: '#FAF6F0' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Lead paragraph */}
        <motion.p
          variants={fadeUp(0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="font-sans font-normal text-[#2E2233] max-w-[700px] mx-auto text-center"
          style={{ fontSize: 'clamp(18px, 2.5vw, 20px)', lineHeight: 1.65 }}
        >
          Eventos Angelical lets you design your own event experience. Pick from our menu of services
          — buffet, custom cakes, snack bar, bartender, or DJ — and combine them however you want.
          Every event is different, so every package is built from scratch based on what you actually need.
        </motion.p>

        {/* Services list — stagger container */}
        <motion.div
          variants={staggerContainer(0.12, 0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-16 md:mt-20 flex flex-col md:flex-row md:justify-between gap-10 md:gap-6 overflow-x-auto pb-2"
        >
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.name}
              variants={staggerItem}
              className="group relative pl-5 border-l-2 border-transparent hover:border-[#D4A853] transition-colors duration-300"
            >
              <h3
                className="font-display font-semibold text-[#2E2233] relative inline-block"
                style={{
                  fontSize: 'clamp(28px, 3.5vw, 40px)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                }}
              >
                {service.name}
                {/* Animated champagne underline */}
                <motion.span
                  className="absolute bottom-0 left-0 h-px bg-[#D4A853]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={VIEWPORT}
                  transition={{ delay: i * 0.12 + 0.4, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  style={{ transformOrigin: 'left', width: '100%' }}
                  aria-hidden="true"
                />
              </h3>
              <p className="mt-1.5 font-sans text-[#2E2233]/75" style={{ fontSize: '18px' }}>
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.p
          variants={fadeUp(0.2)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-16 text-center font-sans font-medium"
          style={{ color: '#6B21A8', fontSize: 'clamp(17px, 2vw, 19px)' }}
        >
          Serving the greater Los Angeles area. Request your free quote and get a response within 24 hours.
        </motion.p>
      </div>
    </section>
  )
}
