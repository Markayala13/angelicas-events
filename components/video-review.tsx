'use client'

import { motion } from 'framer-motion'
import { clipReveal, fadeUp, VIEWPORT } from '@/lib/use-reveal'

export default function VideoReview() {
  return (
    <section
      id="video"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ background: '#1E0A2E' }}
      aria-label="Video review"
    >
      <div className="mx-auto max-w-5xl px-6">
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
            See It in Action
          </motion.p>
        </div>

        {/* Title */}
        <div className="overflow-hidden mb-14 text-center">
          <motion.h2
            variants={clipReveal(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-serif text-4xl font-bold text-balance text-white inline-block md:text-5xl"
          >
            Don&apos;t Take Our Word for It
          </motion.h2>
        </div>

        {/* Video container */}
        <motion.div
          variants={fadeUp(0.15, 20)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="video-container group relative mx-auto overflow-hidden rounded-xl"
          style={{
            maxWidth: 800,
            aspectRatio: '16 / 9',
            background: 'rgba(46, 34, 51, 0.20)',
            border: '1px solid rgba(168, 85, 247, 0.15)',
          }}
          aria-label="Video placeholder"
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ boxShadow: '0 0 60px rgba(168,85,247,0.14)' }}
            aria-hidden="true"
          />
          <iframe
            className="absolute inset-0 w-full h-full rounded-xl z-10"
            src="https://www.youtube.com/embed/W2rs9uTpoxM?rel=0"
            title="Eventos Angelical - See it in action"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp(0.35)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mx-auto mt-6 max-w-[500px] text-center font-sans text-base font-normal"
          style={{ color: 'rgba(255,255,255,0.60)' }}
        >
          Real clients, real events, real results. This is what working with Eventos Angelical
          looks like.
        </motion.p>
      </div>

      <style jsx>{`
        .video-container {
          transition: box-shadow 0.35s ease;
        }
      `}</style>
    </section>
  )
}
