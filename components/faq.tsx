'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { clipReveal, staggerContainer, staggerItem, VIEWPORT } from '@/lib/use-reveal'

const FAQS = [
  {
    q: 'Do I have to book all the services?',
    a: 'No. You pick what you need — one service or all five. There are no mandatory packages and no minimums.',
  },
  {
    q: 'What areas do you cover?',
    a: 'We serve the greater Los Angeles area and anywhere within a 20-mile radius.',
  },
  {
    q: 'How do I get a quote?',
    a: "Send us a message with your event details and we'll get back to you with everything you need to know.",
  },
  {
    q: 'How far in advance should I book?',
    a: 'The sooner the better — all the details like timing and availability are covered on our first call.',
  },
  {
    q: 'Can I change my package after booking?',
    a: "Reach out to Amabilia directly and we'll work it out. Every event is different and we get that.",
  },
  {
    q: 'What types of events do you cover?',
    a: "Quinceañeras, birthdays, weddings, baby showers, graduations — if there's a reason to celebrate, we're there.",
  },
  {
    q: 'How does payment work?',
    a: 'All payment details are discussed on your first call so everything is clear before moving forward.',
  },
  {
    q: 'Do you provide tables, chairs, or decorations?',
    a: 'Everything is discussed during your consultation so we know exactly what you need and what you already have.',
  },
  {
    q: 'Can I see photos of past events?',
    a: 'Yes — check out our Instagram and Facebook for real photos from events we have done.',
  },
  {
    q: 'What if I have a small budget?',
    a: "That's why you build your own package. Pick what matters most to you and skip the rest. No pressure, no judgment.",
  },
]

function FaqItem({ faq, index }: { faq: (typeof FAQS)[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      variants={staggerItem}
      className="border-b"
      style={{ borderColor: 'rgba(255,255,255,0.08)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-5 text-left gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
      >
        <span
          className="font-sans font-medium text-white"
          style={{ fontSize: 'clamp(17px, 2vw, 19px)' }}
        >
          {faq.q}
        </span>
        <span
          aria-hidden="true"
          className="flex-shrink-0 relative"
          style={{ width: '20px', height: '20px' }}
        >
          <span
            className="absolute top-1/2 left-0 right-0 h-px bg-white transition-transform duration-300"
            style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
          />
          <span
            className="absolute top-1/2 left-0 right-0 h-px bg-white transition-transform duration-300"
            style={{ transform: open ? 'rotate(-45deg)' : 'rotate(90deg)' }}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p
              className="pb-5 font-sans text-white/75"
              style={{ fontSize: 'clamp(14px, 1.6vw, 15px)', lineHeight: 1.65 }}
            >
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-28 md:py-36"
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
        <div className="overflow-hidden mb-14 md:mb-16 text-center">
          <motion.h2
            id="faq-heading"
            variants={clipReveal(0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            className="font-display font-semibold text-white inline-block"
            style={{ fontSize: 'clamp(32px, 5vw, 48px)', letterSpacing: '-0.02em' }}
          >
            Got Questions? We Got You.
          </motion.h2>
        </div>

        <motion.div
          variants={staggerContainer(0.06, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="max-w-3xl mx-auto"
        >
          {FAQS.map((faq, i) => (
            <FaqItem key={faq.q} faq={faq} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
