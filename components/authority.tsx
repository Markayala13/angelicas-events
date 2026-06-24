'use client'

import { motion } from 'framer-motion'
import { clipReveal, staggerContainer, staggerItem, VIEWPORT } from '@/lib/use-reveal'

const POINTS = [
  '10+ years producing events across the greater Los Angeles area',
  'More than 100 events delivered — from intimate gatherings to full-scale celebrations',
  'Buffet, cakes, bar, DJ — all managed under one company, not outsourced',
  'Repeat clients who come back event after event',
  'Personally led by Amabilia Hernández from first call to final cleanup',
]

export default function Authority() {
  return (
    <section
      aria-labelledby="authority-heading"
      className="py-28 md:py-36"
      style={{ background: '#1E0A2E' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 flex flex-col items-center">
        {/* Heading */}
        <div className="overflow-hidden mb-16">
          <motion.h2
            id="authority-heading"
            variants={clipReveal(0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-display font-bold text-white text-center inline-block"
            style={{
              fontSize: 'clamp(36px, 5.5vw, 56px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            100+ Events and Counting
          </motion.h2>
        </div>

        <motion.ul
          variants={staggerContainer(0.14, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex flex-col items-center"
          style={{ gap: '28px' }}
          aria-label="Puntos de autoridad"
        >
          {POINTS.map((point) => (
            <motion.li
              key={point}
              variants={staggerItem}
              className="flex items-center gap-4 max-w-[600px] w-full"
            >
              <span
                aria-hidden="true"
                className="flex-shrink-0 rounded-full"
                style={{ width: '6px', height: '6px', background: '#D4A853' }}
              />
              <p
                className="font-sans text-white/85"
                style={{ fontSize: 'clamp(17px, 2vw, 19px)', lineHeight: 1.65 }}
              >
                {point}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
