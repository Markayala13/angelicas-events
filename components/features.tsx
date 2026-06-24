'use client'

import { motion } from 'framer-motion'
import { clipReveal, staggerContainer, VIEWPORT } from '@/lib/use-reveal'

const FEATURES = [
  {
    title: 'One Team Runs the Whole Show',
    text: "Buffet, cake, bar, DJ — it's not four separate vendors showing up confused. It's one crew that already knows the plan and works together from start to finish.",
    offset: 'md:ml-0',
  },
  {
    title: 'Build Your Package from Scratch',
    text: "No preset bundles, no 'you have to add this.' Start from zero, add what you want, leave out what you don't. Your event, your lineup.",
    offset: 'md:ml-16',
  },
  {
    title: "We Handle the Day So You Don't",
    text: 'From the moment we arrive to the moment we leave, everything is on us — setup, service, coordination, cleanup. You just show up.',
    offset: 'md:ml-32',
  },
]

const featureItem = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as number[],
    },
  },
}

export default function Features() {
  return (
    <section
      aria-labelledby="features-heading"
      className="py-28 md:py-36 overflow-hidden"
      style={{ background: '#1E0A2E' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        {/* Heading */}
        <div className="overflow-hidden mb-16 md:mb-20 text-center">
          <motion.h2
            id="features-heading"
            variants={clipReveal(0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-display font-semibold text-white inline-block"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '-0.02em' }}
          >
            How It Works Behind the Scenes
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer(0.2, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex flex-col gap-12 md:gap-14 max-w-2xl"
        >
          {FEATURES.map((feature) => (
            <motion.div
              key={feature.title}
              variants={featureItem}
              className={`flex gap-6 ${feature.offset}`}
            >
              <div
                aria-hidden="true"
                className="flex-shrink-0 w-0.5 self-start mt-2"
                style={{ height: '40px', background: '#D4A853' }}
              />
              <div className="flex-1">
                <h3
                  className="font-display font-semibold text-white"
                  style={{
                    fontSize: 'clamp(22px, 2.8vw, 30px)',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.15,
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  className="mt-3 font-sans text-white/80"
                  style={{ fontSize: 'clamp(15px, 1.7vw, 17px)', lineHeight: 1.65 }}
                >
                  {feature.text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
