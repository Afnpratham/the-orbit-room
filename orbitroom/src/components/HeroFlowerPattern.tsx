import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECT_ROOM_URL } from '../config/site'

/* ── Framer entrance animations ── */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function HeroFlowerPattern() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-6 pt-24"
    >
      {/* The cosmic flower itself is a fixed cinematic layer rendered at the app
          root (CosmicFlowerBackground) so it stays centered and recedes on
          scroll rather than scrolling away with this section. */}

      {/* ── Soft dark halo behind text for readability (above video, below text) ── */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[5] h-[420px] w-[760px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/35 blur-3xl" />

      {/* ── Fine noise/grain overlay ── */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.035] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* ── TEXT CONTENT ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.span
          variants={item}
          className="liquid-glass mb-7 rounded-full px-4 py-1.5 text-xs tracking-[0.2em] text-muted"
        >
          CREATIVE • VIDEO • WEB
        </motion.span>

        <motion.h1
          variants={item}
          className="hero-title text-balance text-5xl leading-[0.95] tracking-tight text-text-primary sm:text-6xl md:text-7xl lg:text-8xl"
        >
          The{' '}
          <span className="font-display italic accent-text">Orbit</span>{' '}
          Room
        </motion.h1>

        <motion.p
          variants={item}
          className="hero-subtitle mt-6 max-w-xl font-display text-xl italic text-text-primary/90 sm:text-2xl"
        >
          Creatives, videos, and websites built around your brand.
        </motion.p>

        <motion.p
          variants={item}
          className="hero-subtitle mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
        >
          A creative digital studio helping brands look sharper, communicate better,
          and turn attention into trust through design, video, and web.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href={PROJECT_ROOM_URL}
            className="accent-gradient group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-bg transition-transform duration-300 hover:scale-[1.03]"
          >
            View Work
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <a
            href="#contact"
            className="liquid-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-text-primary transition-transform duration-300 hover:scale-[1.03]"
          >
            Start a Project
          </a>
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ── */}
      <motion.a
        href="#intro"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.2em] text-muted"
      >
        <span>SCROLL TO EXPLORE</span>
        <span className="relative flex h-9 w-5 justify-center rounded-full border border-stroke">
          <motion.span
            animate={{ y: [3, 14, 3], opacity: [1, 0.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent-blue"
          />
        </span>
      </motion.a>

      {/* ── Soft blend into the next section (no hard black cut) ── */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-56 bg-gradient-to-b from-transparent via-black/20 to-black/45" />
    </section>
  )
}
