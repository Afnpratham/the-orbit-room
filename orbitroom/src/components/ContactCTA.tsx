import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react'
import Reveal from './Reveal'
import {
  EMAIL,
  EMAIL_HREF,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_URL,
} from '../config/site'

/** Inline Instagram glyph (lucide dropped its brand icons). */
function Instagram({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

export default function ContactCTA() {
  return (
    <section id="contact" className="scroll-mt-32 bg-transparent px-4 pb-10 pt-12 md:pb-16">
      <div className="relative mx-auto max-w-container overflow-hidden rounded-[2rem] px-6 py-24 md:px-16 md:py-32">
        {/* Glass panel — lets the page atmosphere read through instead of a solid block */}
        <div className="absolute inset-0 bg-white/[0.025]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.10),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(255,255,255,0.07),transparent_55%)]" />
        <div className="absolute inset-0 animate-glow-pulse bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.08),transparent_60%)]" />
        <div className="liquid-glass pointer-events-none absolute inset-0 rounded-[2rem] opacity-60" />

        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
          <Reveal>
            <h2 className="text-balance text-4xl leading-[1.05] tracking-tight text-text-primary sm:text-5xl md:text-6xl">
              Got a brand to build? Let’s bring it into{' '}
              <span className="font-display italic accent-text">orbit.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
              Tell us what you’re building, and we’ll help shape the visuals, videos, and website
              around it.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="accent-gradient inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-bg"
              >
                Start a Project
                <ArrowUpRight size={16} />
              </motion.a>
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.98 }}
                className="liquid-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-text-primary"
              >
                <MessageCircle size={16} />
                Message on WhatsApp
              </motion.a>
            </div>
          </Reveal>

          {/* Direct contact channels */}
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">
              <a
                href={EMAIL_HREF}
                className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
              >
                <Mail size={15} />
                {EMAIL}
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
              >
                <Phone size={15} />
                {PHONE_DISPLAY}
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
              >
                <Instagram size={15} />
                Instagram
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-text-primary"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
