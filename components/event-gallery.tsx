'use client'

import { motion } from 'framer-motion'
import { clipReveal, staggerContainer, scaleIn, VIEWPORT } from '@/lib/use-reveal'
import Image from 'next/image'

const CONTAINERS = [
  { id: 1, label: 'Wide Shot', src: '/img/ksenia_ayala_WIDE_SHOT_DEL_SETUP_COMPLETO_Samsung_Galaxy_phon_e0972c46-ca98-44b7-9e87-a75b79505323_0.png' },
  { id: 2, label: 'Boda', src: '/img/ksenia_ayala_BODA_Candid_photo_taken_with_a_Samsung_Galaxy_ph_82e0c62e-752f-4dab-b6fd-844ed94dab2d_2.png' },
  { id: 3, label: 'Buffet Table', src: '/img/ksenia_ayala_BUFFET_TABLE_Candid_photo_taken_with_a_Samsung_G_3593b561-729d-4c5b-9bb8-f0e2c86901ba_2.png' },
  { id: 4, label: 'Cake Moment', src: '/img/ksenia_ayala_CAKE_MOMENT_Photo_taken_with_a_Samsung_Galaxy_ph_6bc45ef7-0d92-4ed8-bb53-513cbadddd48_2.png' },
  { id: 5, label: 'Familia', src: '/img/ksenia_ayala_FAMILIA_EN_LA_MESA_Samsung_Galaxy_phone_photo_in_91f98e61-59c5-490d-8b8e-a989d19c82d2_2.png' },
  { id: 6, label: 'DJ Booth', src: '/img/ksenia_ayala_PROMPT_3_DJ_BOOTH_Phone_photo_taken_with_a_Samsu_5a331aef-4fb1-40c1-aac8-a93c305e8237_1.png' },
  { id: 7, label: 'Bartender', src: '/img/ksenia_ayala_PROMPT_4_BARTENDER_SERVING_Candid_Samsung_Galaxy_4dc613eb-da78-4abc-a220-c42d658bd42e_3.png' },
  { id: 8, label: 'Inside Event', src: '/img/Photo_taken_with_a_Samsung_Galaxy_phone_inside_an_-1782254108958.png' },
]

const photoVariant = {
  hidden: { opacity: 0, scale: 0.97, y: 16 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as number[],
    },
  },
}

function PhotoContainer({ label, src }: { label: string, src: string }) {
  return (
    <motion.div
      variants={photoVariant}
      className="photo-container group relative overflow-hidden rounded-lg w-full h-full min-h-[250px] md:min-h-[300px]"
      style={{
        background: 'rgba(46, 34, 51, 0.30)',
        border: '1px solid rgba(168, 85, 247, 0.10)',
      }}
    >
      <Image
        src={src}
        alt={label}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div
        className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-black/20"
        style={{ boxShadow: 'inset 0 0 40px rgba(168,85,247,0.10)' }}
        aria-hidden="true"
      />
    </motion.div>
  )
}

export default function EventGallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden py-24 md:py-32"
      style={{ background: '#1E0A2E' }}
      aria-label="Event gallery"
    >
      <div className="mx-auto max-w-6xl px-6">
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
            Our Work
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
            Real Events. Real Moments.
          </motion.h2>
        </div>

        {/* Desktop & Mobile grid */}
        <motion.div
          variants={staggerContainer(0.1, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          aria-label="Photo gallery grid"
        >
          {CONTAINERS.map((c) => (
            <div key={c.id}>
              <PhotoContainer label={c.label} src={c.src} />
            </div>
          ))}
        </motion.div>

        {/* Caption */}
        <motion.p
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5, delay: 0.5 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-10 text-center font-sans text-base font-normal"
          style={{ color: 'rgba(255,255,255,0.60)' }}
        >
          Follow us on Instagram and Facebook for more
        </motion.p>
      </div>

      <style jsx>{`
        .photo-container {
          transition: border-color 0.35s ease, box-shadow 0.35s ease;
        }
        .photo-container:hover {
          border-color: rgba(168, 85, 247, 0.40) !important;
          box-shadow: 0 0 40px rgba(168, 85, 247, 0.08);
        }
      `}</style>
    </section>
  )
}
