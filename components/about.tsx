'use client'

import { motion } from 'framer-motion'
import { clipReveal, fadeUp, staggerContainer, staggerItem, VIEWPORT } from '@/lib/use-reveal'

export default function About() {
  return (
    <section
      id="nosotros"
      aria-labelledby="about-heading"
      className="py-28 md:py-36"
      style={{ background: '#FAF6F0' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          variants={staggerContainer(0.12, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="max-w-[600px] mx-auto flex flex-col items-center text-center"
        >
          {/* Eyebrow */}
          <div className="overflow-hidden mb-4">
            <motion.p
              variants={clipReveal(0)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="font-sans font-semibold uppercase text-[#D4A853]"
              style={{ fontSize: '13px', letterSpacing: '0.12em' }}
            >
              THE STORY
            </motion.p>
          </div>

          {/* Heading */}
          <div className="overflow-hidden">
            <motion.h2
              id="about-heading"
              variants={clipReveal(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="font-display font-bold text-[#2E2233] inline-block"
              style={{
                fontSize: 'clamp(32px, 5vw, 48px)',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
              }}
            >
              10+ Years Making It Happen
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-6 font-sans text-[#2E2233]"
            style={{ fontSize: 'clamp(16px, 1.8vw, 17px)', lineHeight: 1.8 }}
          >
            Amabilia Hern&aacute;ndez founded Eventos Angelical because she saw too many families
            overpaying or settling for less on their events. Her solution was simple — fair prices,
            real quality, and packages that fit what people actually need. Over 10 years later,
            that&apos;s still exactly how she runs it.
          </motion.p>

          {/* Signature */}
          <motion.div
            variants={fadeUp(0.38)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-8"
            aria-label="Firma de Amabilia Hernández"
          >
            <div
              aria-hidden="true"
              className="w-16 h-px mx-auto mb-4"
              style={{ background: '#D4A853' }}
            />
            <span
              className="font-display italic font-light text-[#D4A853]"
              style={{ fontSize: '28px', letterSpacing: '0.01em' }}
            >
              Amabilia Hern&aacute;ndez
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
