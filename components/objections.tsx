'use client'

import { motion } from 'framer-motion'
import { clipReveal, staggerContainer, scaleIn, VIEWPORT } from '@/lib/use-reveal'

const BLOCKS = [
  "Eventos Angelical has handled over 100 events with the same in-house team. Buffet, cakes, bar, DJ — everyone works together because they've been doing it together for over 10 years.",
  "Your quote covers exactly what you chose. You built the package yourself — you already know what's in it and what it costs before saying yes.",
  "100+ events delivered and families that keep calling back. Amabilia runs every event personally — her name is on it and she treats it that way.",
  "That's exactly why you build your own package. Need just a cake and DJ? That's your call. You're never forced to pay for services you didn't ask for.",
]

export default function Objections() {
  return (
    <section
      aria-labelledby="objections-heading"
      className="py-28 md:py-36"
      style={{ background: '#FAF6F0' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="overflow-hidden mb-14 md:mb-16 text-center">
          <motion.h2
            id="objections-heading"
            variants={clipReveal(0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-display font-semibold text-[#2E2233] inline-block"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '-0.02em' }}
          >
            Built on Trust
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer(0.14, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 max-w-5xl mx-auto"
        >
          {BLOCKS.map((text, i) => (
            <motion.div
              key={i}
              variants={scaleIn(0)}
              className="pl-6"
              style={{ borderLeft: '3px solid #6B21A8' }}
            >
              <p
                className="font-sans text-[#2E2233]/80"
                style={{ fontSize: 'clamp(17px, 2vw, 19px)', lineHeight: 1.65 }}
              >
                {text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
