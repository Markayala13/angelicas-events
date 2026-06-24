'use client'

import { motion } from 'framer-motion'
import { clipReveal, fadeUp, slideLeft, VIEWPORT } from '@/lib/use-reveal'

export default function Differentiator() {
  return (
    <section
      aria-labelledby="differentiator-heading"
      className="py-28 md:py-36 overflow-hidden"
      style={{ background: '#1E0A2E' }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center gap-16 md:gap-20">
        {/* Text */}
        <div className="flex-1 md:max-w-[55%]">
          {/* Eyebrow — clip reveal */}
          <div className="overflow-hidden mb-4">
            <motion.p
              variants={clipReveal(0)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="font-sans font-semibold uppercase text-[#D4A853]"
              style={{ fontSize: '13px', letterSpacing: '0.12em' }}
            >
              WHY US
            </motion.p>
          </div>

          {/* Heading — line by line clip */}
          <h2
            id="differentiator-heading"
            className="font-display font-bold text-white"
            style={{
              fontSize: 'clamp(36px, 5vw, 56px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            {['You Build It.', 'We Bring It.'].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  whileInView={{ y: '0%' }}
                  viewport={VIEWPORT}
                  transition={{ delay: i * 0.1 + 0.08, duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            variants={fadeUp(0.3)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="mt-6 font-sans text-white/85 max-w-[500px]"
            style={{ fontSize: 'clamp(16px, 1.8vw, 17px)', lineHeight: 1.65 }}
          >
            Forget cookie-cutter event packages. With Eventos Angelical, you&apos;re in control —
            choose your buffet, your cake, your bartender, your DJ, in any combination. No minimums,
            no forced bundles, no surprises. Just your event, built your way.
          </motion.p>
        </div>

        {/* Decorative circles */}
        <div className="flex-shrink-0 w-64 h-64 md:w-80 md:h-80 relative flex items-center justify-center">
          {[
            { size: '100%', dur: '60s' },
            { size: '72%', dur: '80s', reverse: true },
            { size: '44%', dur: '100s' },
          ].map((circle, i) => (
            <div
              key={i}
              aria-hidden="true"
              className="absolute rounded-full border spin-slow"
              style={{
                width: circle.size,
                height: circle.size,
                borderColor: 'rgba(168,85,247,0.18)',
                borderWidth: '1px',
                animationDuration: circle.dur,
                animationDirection: circle.reverse ? 'reverse' : 'normal',
              }}
            />
          ))}

          <motion.div
            variants={fadeUp(0.5)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="relative z-10 text-center"
          >
            <span
              className="font-display italic font-light text-[#D4A853] block leading-none"
              style={{ fontSize: '80px' }}
            >
              100%
            </span>
            <span
              className="font-sans text-white/50 uppercase tracking-[0.1em] mt-1 block"
              style={{ fontSize: '11px' }}
            >
              Your Control
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
