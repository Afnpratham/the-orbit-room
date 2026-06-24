import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECT_ROOM_URL } from '../config/site'

/* Radial petal layers — each is the same soft elliptical petal repeated around
 * the center. Counts kept within an elegant range so the bloom reads as a
 * translucent flower, not a web of lines. */
const OUTER = Array.from({ length: 12 }, (_, i) => i * 30)
const MID = Array.from({ length: 12 }, (_, i) => i * 30 + 15)
const INNER = Array.from({ length: 6 }, (_, i) => i * 60)

// A few faint, deterministic particles — premium dust, not space stars.
const PARTICLES = [
  { top: '22%', left: '30%', s: 3, d: '0s' },
  { top: '34%', left: '70%', s: 2, d: '1.5s' },
  { top: '62%', left: '24%', s: 2, d: '3s' },
  { top: '70%', left: '64%', s: 3, d: '2s' },
  { top: '46%', left: '82%', s: 2, d: '4s' },
  { top: '18%', left: '54%', s: 2, d: '5s' },
  { top: '78%', left: '44%', s: 2, d: '1s' },
]

/**
 * A translucent, glass-like digital flower. Built from layered soft-blurred
 * SVG petals arranged radially, with a warm/silver center glow. One layer
 * rotates very slowly; the whole bloom breathes and shimmers gently.
 */
function HeroFlower() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {/* Ambient blue glow far behind the bloom */}
      <div className="absolute h-[120vmin] w-[120vmin] animate-glow-pulse rounded-full bg-[radial-gradient(circle,rgba(78,133,191,0.18),rgba(137,170,204,0.05)_38%,transparent_66%)]" />

      <div className="relative h-[clamp(320px,84vmin,920px)] w-[clamp(320px,84vmin,920px)] animate-breathe-soft opacity-90 sm:opacity-100">
        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" fill="none">
          <defs>
            {/* Petals brighten toward the center (bottom of each ellipse) */}
            <linearGradient id="petalOuter" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#89aacc" stopOpacity="0.11" />
              <stop offset="0.85" stopColor="#b9d2ea" stopOpacity="0.24" />
              <stop offset="1" stopColor="#dce9f5" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="petalMid" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#9fc0e0" stopOpacity="0.16" />
              <stop offset="1" stopColor="#e6f0fa" stopOpacity="0.44" />
            </linearGradient>
            <linearGradient id="petalInner" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="0.55" stopColor="#cfe0f2" stopOpacity="0.24" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.5" />
            </linearGradient>
            <filter id="softA" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <filter id="softB" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <filter id="softC" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* Outer petals — broad and soft */}
          <g filter="url(#softA)">
            {OUTER.map((a) => (
              <ellipse
                key={`o-${a}`}
                cx="300"
                cy="172"
                rx="58"
                ry="170"
                transform={`rotate(${a} 300 300)`}
                fill="url(#petalOuter)"
              />
            ))}
          </g>

          {/* Mid petals — the one slowly rotating layer */}
          <g
            filter="url(#softB)"
            className="animate-spin-slowest"
            style={{ transformBox: 'view-box', transformOrigin: '300px 300px' }}
          >
            {MID.map((a) => (
              <ellipse
                key={`m-${a}`}
                cx="300"
                cy="200"
                rx="44"
                ry="132"
                transform={`rotate(${a} 300 300)`}
                fill="url(#petalMid)"
              />
            ))}
          </g>

          {/* Inner petals — brighter, shimmer in opacity */}
          <g filter="url(#softC)" className="animate-shimmer">
            {INNER.map((a) => (
              <ellipse
                key={`i-${a}`}
                cx="300"
                cy="236"
                rx="30"
                ry="92"
                transform={`rotate(${a} 300 300)`}
                fill="url(#petalInner)"
              />
            ))}
          </g>
        </svg>

        {/* Soft particles */}
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="absolute animate-shimmer rounded-full bg-white/40"
            style={{
              top: p.top,
              left: p.left,
              width: p.s,
              height: p.s,
              animationDelay: p.d,
            }}
          />
        ))}

        {/* Warm/silver center glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-[34%] w-[34%] animate-glow-pulse rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85),rgba(190,210,234,0.45)_42%,rgba(78,133,191,0.12)_64%,transparent_75%)] blur-[6px]" />
          <div className="absolute h-[12%] w-[12%] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95),rgba(214,228,244,0.6)_55%,transparent_75%)] blur-[2px]" />
        </div>
      </div>
    </div>
  )
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
}

export default function HeroOrbitPattern() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-6 pt-24"
    >
      {/* Subtle radial base gradient behind the bloom */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(20,26,34,0.9),hsl(var(--bg))_70%)]" />

      <HeroFlower />

      {/* Vignette to keep edges dark and text legible */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_34%,hsl(var(--bg))_84%)]" />

      {/* Soft dark halo directly behind the text for readability */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[56vmin] w-[66vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(0,0,0,0.42),transparent_56%)]" />

      {/* Fine grain/noise overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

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
          className="text-balance text-5xl leading-[0.95] tracking-tight text-text-primary sm:text-6xl md:text-7xl"
        >
          The <span className="font-display italic accent-text">Orbit</span> Room
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl font-display text-xl italic text-text-primary/90 sm:text-2xl"
        >
          Creatives, videos, and websites built around your brand.
        </motion.p>

        <motion.p variants={item} className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          A creative digital studio helping brands look sharper, communicate better, and turn
          attention into trust through design, video, and web.
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={PROJECT_ROOM_URL}
            className="accent-gradient group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-bg transition-transform duration-300 hover:scale-[1.03]"
          >
            View Work
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="liquid-glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-text-primary transition-transform duration-300 hover:scale-[1.03]"
          >
            Start a Project
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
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
    </section>
  )
}
