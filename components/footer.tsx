'use client'

export default function Footer() {
  return (
    <footer
      id="contacto"
      role="contentinfo"
      aria-label="Footer — Eventos Angelical"
      className="pt-16 md:pt-20"
      style={{ background: '#150820' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Three columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 pb-12 md:pb-16">
          {/* Column 1 — Brand */}
          <div>
            <div className="flex flex-col leading-none mb-4">
              <span
                className="font-display italic font-light text-[#D4A853] text-xl tracking-wide"
              >
                Eventos
              </span>
              <span
                className="font-display font-semibold text-white text-2xl"
                style={{ letterSpacing: '-0.02em' }}
              >
                Angelical
              </span>
            </div>
            <p
              className="font-sans text-white/50"
              style={{ fontSize: '14px', lineHeight: 1.65 }}
            >
              Your event, built your way.
            </p>
          </div>

          {/* Column 2 — Contact */}
          <div>
            <p
              className="font-sans font-medium text-white mb-3"
              style={{ fontSize: '17px' }}
            >
              Amabilia Hern&aacute;ndez
            </p>
            <address className="not-italic flex flex-col gap-1.5">
              <a
                href="mailto:amabiliahernandez11@gmail.com"
                className="font-sans text-white/70 hover:text-[#D4A853] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
                style={{ fontSize: '14px' }}
              >
                amabiliahernandez11@gmail.com
              </a>
              <a
                href="tel:+18187938003"
                className="font-sans text-white/70 hover:text-[#D4A853] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
                style={{ fontSize: '14px' }}
              >
                (818) 793-8003
              </a>
              <a
                href="tel:+18182648679"
                className="font-sans text-white/70 hover:text-[#D4A853] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
                style={{ fontSize: '14px' }}
              >
                (818) 264-8679
              </a>
              <a
                href="tel:+18189327397"
                className="font-sans text-white/70 hover:text-[#D4A853] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
                style={{ fontSize: '14px' }}
              >
                (818) 932-7397
              </a>
            </address>
          </div>

          {/* Column 3 — Social */}
          <div>
            <p
              className="font-sans font-semibold uppercase text-[#D4A853] mb-4"
              style={{ fontSize: '12px', letterSpacing: '0.1em' }}
            >
              Follow Us
            </p>
            <div className="flex flex-col gap-2">
              {[
                { label: 'Facebook', href: 'https://facebook.com' },
                { label: 'Instagram', href: 'https://instagram.com' },
                { label: 'TikTok', href: 'https://tiktok.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group font-sans text-white/70 inline-flex items-center gap-1 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-sm"
                  style={{
                    fontSize: '14px',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#D4A853' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
                >
                  <span>{social.label}</span>
                  <span
                    aria-hidden="true"
                    className="block h-px bg-[#D4A853] transition-all duration-300"
                    style={{ width: '0%' }}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t py-6 flex items-center justify-center"
          style={{ borderColor: 'rgba(255,255,255,0.05)' }}
        >
          <p
            className="font-sans text-white/40 text-center"
            style={{ fontSize: '13px' }}
          >
            &copy; 2026 Eventos Angelical. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
