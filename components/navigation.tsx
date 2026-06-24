'use client'

import { useEffect, useReducer, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navigation() {
  const [scrolled, toggleScrolled] = useReducer((_: boolean, next: boolean) => next, false)
  const [menuOpen, toggleMenu] = useReducer((s: boolean) => !s, false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => toggleScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleLinkClick = () => {
    if (menuOpen) toggleMenu()
  }

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'backdrop-blur-xl bg-[#1E0A2E]/80 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Navegación principal"
          className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20"
        >
          {/* Logo */}
          <a
            href="#"
            aria-label="Eventos Angelical — inicio"
            className="flex flex-col leading-none"
          >
            <span
              className="font-display italic font-light text-[#D4A853] text-lg tracking-wide"
              style={{ fontStyle: 'italic' }}
            >
              Eventos
            </span>
            <span
              className="font-display font-semibold text-white text-xl tracking-tight"
              style={{ letterSpacing: '-0.02em' }}
            >
              Angelical
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-base font-medium text-white/75 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="font-sans text-base font-semibold uppercase tracking-[0.08em] text-[#1E0A2E] bg-[#D4A853] px-5 py-2.5 rounded-full border border-transparent hover:bg-[#E8B964] hover:shadow-[0_0_20px_rgba(212,168,83,0.3)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={menuButtonRef}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={toggleMenu}
            className="md:hidden relative z-50 flex flex-col gap-[5px] p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded"
          >
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                menuOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? 'opacity-0 scale-x-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${
                menuOpen ? '-rotate-45 -translate-y-[7px]' : ''
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Menú de navegación"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #1E0A2E 0%, #3B0764 50%, #1E0A2E 100%)',
            }}
          >
            <nav aria-label="Menú móvil" className="flex flex-col items-center gap-10">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-semibold text-5xl text-white hover:text-[#D4A853] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contacto"
                onClick={handleLinkClick}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.38, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 font-sans text-base font-semibold uppercase tracking-[0.08em] text-[#1E0A2E] bg-[#D4A853] px-8 py-3 rounded-full border border-transparent hover:bg-[#E8B964] hover:shadow-[0_0_20px_rgba(212,168,83,0.3)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A853]"
              >
                Get a Quote
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
