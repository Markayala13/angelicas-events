'use client'

import { motion } from 'framer-motion'
import { clipReveal, staggerContainer, staggerItem, VIEWPORT } from '@/lib/use-reveal'

const STEPS = [
  { number: '1', text: 'Reach out — call, text, or DM us with what you have in mind' },
  { number: '2', text: "We'll go over everything with you and build your custom package" },
  { number: '3', text: 'You enjoy your event while we take care of it all' },
]

export default function HowToBook() {
  return (
    <section
      aria-labelledby="how-to-book-heading"
      className="py-28 md:py-36"
      style={{ background: '#FAF6F0' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="overflow-hidden mb-14 md:mb-16 text-center">
          <motion.h2
            id="how-to-book-heading"
            variants={clipReveal(0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-display font-semibold text-[#2E2233] inline-block"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '-0.02em' }}
          >
            Three Steps to Your Perfect Event
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer(0.18, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 max-w-5xl mx-auto"
        >
          {STEPS.map((step) => (
            <motion.div
              key={step.number}
              variants={staggerItem}
              className="flex flex-col items-center md:items-start text-center md:text-left"
            >
              <span
                className="font-display italic font-light text-[#D4A853] leading-none"
                aria-hidden="true"
                style={{ fontSize: '64px' }}
              >
                {step.number}
              </span>
              <p
                className="mt-3 font-sans text-[#2E2233]"
                style={{ fontSize: 'clamp(15px, 1.7vw, 17px)', lineHeight: 1.65 }}
              >
                {step.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
