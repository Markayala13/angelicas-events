'use client'

import { motion } from 'framer-motion'
import { clipReveal, fadeUp, staggerContainer, staggerItem, VIEWPORT } from '@/lib/use-reveal'

const BENEFITS = [
  {
    title: 'No More Vendor Headaches',
    text: "Forget coordinating a caterer, a baker, a bartender and a DJ separately. Eventos Angelical brings everything under one roof so you don't have to chase anyone down.",
  },
  {
    title: 'Zero Waste on Your Budget',
    text: "Every dollar goes where you decided it should go. No filler services, no package markups, no hidden fees. You designed your package — you only pay for that.",
  },
  {
    title: 'Actually Enjoy Your Event',
    text: "When everything is handled by one team that already knows the plan, you're not running around solving problems. You're where you should be — celebrating.",
  },
]

export default function Benefits() {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="py-28 md:py-36"
      style={{ background: '#FAF6F0' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading — clip reveal */}
        <div className="overflow-hidden mb-16 text-center">
          <motion.h2
            id="benefits-heading"
            variants={clipReveal(0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-display font-semibold text-[#2E2233] inline-block"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '-0.02em' }}
          >
            What You Get
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer(0.18, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="max-w-[700px] mx-auto flex flex-col gap-10"
        >
          {BENEFITS.map((benefit, i) => (
            <motion.div key={benefit.title} variants={staggerItem}>
              {i > 0 && (
                <div
                  aria-hidden="true"
                  className="w-full h-px mb-10"
                  style={{ background: 'rgba(232,160,191,0.3)' }}
                />
              )}
              <h3
                className="font-display font-semibold text-[#2E2233]"
                style={{
                  fontSize: 'clamp(24px, 3vw, 32px)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                {benefit.title}
              </h3>
              <p
                className="mt-4 font-sans text-[#2E2233]/80"
                style={{ fontSize: 'clamp(17px, 2vw, 19px)', lineHeight: 1.65 }}
              >
                {benefit.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
