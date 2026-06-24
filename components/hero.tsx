'use client'

import { useState, useEffect } from 'react'
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion'
import { clipReveal, fadeUp } from '@/lib/use-reveal'
import Image from 'next/image'

const HERO_IMAGES = [
  '/img/ksenia_ayala_WIDE_SHOT_DEL_SETUP_COMPLETO_Samsung_Galaxy_phon_e0972c46-ca98-44b7-9e87-a75b79505323_0.png',
  '/img/hero/ksenia_ayala_A_lush_floral_centerpiece_arrangement_with_deep__2dec6b6d-eb21-48e2-bf99-b02e0ab83b40_3.png',
  '/img/hero/ksenia_ayala_A_three-tier_elegant_wedding_cake_with_white_fro_56ba641c-5f93-40c0-a7f9-d9691ed51d01_0.png',
  '/img/hero/ksenia_ayala_Two_crystal_champagne_flutes_clinking_together_m_64c4e40e-2f1c-4c44-8dca-7ad1f0d51ae9_1.png'
]

const TITLE_WORDS = ['One', 'Call.', 'Every', 'Detail', 'Covered.']

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="inicio"
      aria-label="Hero — Eventos Angelical"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1E0A2E]"
    >
      {/* Background Image Slider */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={currentImageIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGES[currentImageIndex]}
            alt="Eventos Angelical Event Setup"
            fill
            className="object-cover object-center"
            priority={currentImageIndex === 0}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-[#1E0A2E]/80 z-[1]" aria-hidden="true" />
      
      <div className="noise-overlay z-[2]" aria-hidden="true" />

      {/* "Celebrate" watermark */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none select-none overflow-hidden z-[3]"
        style={{ right: '-2%' }}
      >
        <span
          className="font-display italic text-white block"
          style={{
            fontSize: 'clamp(140px, 22vw, 300px)',
            fontWeight: 300,
            opacity: 0.04,
            transform: 'rotate(-5deg)',
            lineHeight: 1,
            letterSpacing: '-0.04em',
            whiteSpace: 'nowrap',
          }}
        >
          Celebrate
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 pt-32 pb-24 flex flex-col items-center text-center">
        {/* Title — each word clips up from below */}
        <h1
          className="font-display font-bold text-white mb-6 flex flex-wrap justify-center gap-x-4 gap-y-1"
          style={{
            fontSize: 'clamp(40px, 7vw, 72px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.08,
          }}
        >
          {TITLE_WORDS.map((word, i) => (
            <span key={word + i} className="overflow-hidden inline-block">
              <motion.span
                className="inline-block"
                initial={prefersReducedMotion ? false : { y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.65,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: TITLE_WORDS.length * 0.08 + 0.25,
            duration: 0.55,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="font-sans font-normal text-white/85 max-w-[600px]"
          style={{ fontSize: 'clamp(18px, 2.5vw, 20px)', lineHeight: 1.65 }}
        >
          Buffet, cakes, snack bar, bartender, DJ — mix and match exactly what your event needs.
          Eventos Angelical handles everything so you can enjoy the party. Serving the Los Angeles area.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: TITLE_WORDS.length * 0.08 + 0.5,
            duration: 0.5,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <a
            href="#contacto"
            className="font-sans font-semibold uppercase text-[#1E0A2E] rounded-full inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E0A2E]"
            style={{
              fontSize: '14px',
              letterSpacing: '0.08em',
              padding: '16px 40px',
              background: '#D4A853',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease, background 0.3s ease',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.transform = 'translateY(-2px) scale(1.02)'
              el.style.background = '#E8B964'
              el.style.boxShadow = '0 8px 30px rgba(212,168,83,0.45)'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.transform = 'translateY(0) scale(1)'
              el.style.background = '#D4A853'
              el.style.boxShadow = 'none'
            }}
          >
            Request a Quote
          </a>
        </motion.div>

        {/* Urgency */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: TITLE_WORDS.length * 0.08 + 0.75,
            duration: 0.5,
          }}
          className="mt-4 font-sans text-base"
          style={{ color: '#E8A0BF', fontSize: '13px' }}
        >
          Weekend dates are filling up fast
        </motion.p>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
      />
    </section>
  )
}
