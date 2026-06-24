'use client'

import { motion } from 'framer-motion'
import { fadeUp, VIEWPORT } from '@/lib/use-reveal'

export default function WhoIsThisFor() {
  return (
    <section
      aria-labelledby="who-heading"
      className="py-28 md:py-36 overflow-hidden"
      style={{ background: '#1E0A2E' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 flex flex-col items-center text-center">
        {/* Heading — line by line reveal */}
        <h2
          id="who-heading"
          className="font-display font-bold text-white max-w-3xl"
          style={{
            fontSize: 'clamp(32px, 5vw, 56px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}
        >
          {['For Families Who Want', 'It All Without the Stress'].map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                whileInView={{ y: '0%' }}
                viewport={VIEWPORT}
                transition={{ delay: i * 0.1, duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>

        <motion.p
          variants={fadeUp(0.25)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-6 font-sans text-white/85 max-w-[600px]"
          style={{ fontSize: 'clamp(16px, 1.8vw, 17px)', lineHeight: 1.65 }}
        >
          Made for people planning quincea&ntilde;eras, birthdays, weddings or any celebration
          who don&apos;t want to deal with five different vendors and five different headaches.
          You want one team that shows up and handles everything.
        </motion.p>

        <motion.a
          href="#contacto"
          variants={fadeUp(0.4)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-10 font-sans font-semibold uppercase text-white rounded-full inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E0A2E]"
          style={{
            fontSize: '14px',
            letterSpacing: '0.08em',
            padding: '16px 40px',
            background: '#6B21A8',
            transition: 'transform 0.25s ease, box-shadow 0.25s ease, background 0.3s ease',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget
            el.style.transform = 'translateY(-2px) scale(1.02)'
            el.style.boxShadow = '0 8px 30px rgba(168,85,247,0.45)'
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget
            el.style.transform = 'translateY(0) scale(1)'
            el.style.background = '#6B21A8'
            el.style.boxShadow = ''
          }}
        >
          Request a Quote
        </motion.a>
      </div>
    </section>
  )
}
