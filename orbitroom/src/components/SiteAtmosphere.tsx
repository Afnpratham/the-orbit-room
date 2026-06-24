import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const POSTER = '/videos/cosmic-flower-final-poster.jpg'

/**
 * One shared, fixed background layer behind the entire page.
 *
 * The cosmic flower lives here as a subtle grayscale atmosphere so the rest of
 * the site (everything after the hero) reads as one continuous cinematic
 * surface. To avoid a *second* flower stacking on top of the bright hero flower
 * (CosmicFlowerBackground) while the hero is in view, this layer is gated by
 * scroll: it is fully invisible at the top of the page and only fades in as the
 * hero scrolls away. That creates a clean handoff —
 *   hero flower (1 → 0.38) hands off to → atmosphere flower (0 → ~0.30)
 * instead of two flower videos visible at once.
 *
 * Sits at z-0 (behind all page content, which renders at z-10+).
 */
export default function SiteAtmosphere() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const glowRef = useRef<HTMLVideoElement>(null)

  const [viewportH, setViewportH] = useState(() =>
    typeof window === 'undefined' ? 800 : window.innerHeight,
  )
  useEffect(() => {
    const onResize = () => setViewportH(window.innerHeight)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  /* ── Scroll-gated reveal ──
     0 at the top of the page, holds at 0 until ~70% of the first viewport
     (hero) has scrolled, then fades up to full once the hero is gone. The
     videos carry their own subtle opacity, so "full" here means the atmosphere
     settles at its designed ~0.22–0.30 look once the hero has handed off. */
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, viewportH * 0.7, viewportH], [0, 0, 1])

  useEffect(() => {
    for (const video of [videoRef.current, glowRef.current]) {
      if (!video) continue
      video.muted = true
      video.defaultMuted = true
      // Autoplay can be deferred by the browser; the poster keeps it looking good.
      void video.play().catch(() => {})
    }
  }, [])

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Soft glow duplicate behind the main atmosphere video */}
      <video
        ref={glowRef}
        className="absolute inset-0 h-full w-full scale-[1.03] object-contain object-center opacity-[0.18]"
        style={{ filter: 'blur(22px) brightness(1.2)', mixBlendMode: 'screen' }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={POSTER}
        tabIndex={-1}
      >
        <source src="/videos/cosmic-flower-final.webm" type="video/webm" />
        <source src="/videos/cosmic-flower-final.mp4" type="video/mp4" />
      </video>

      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-contain object-center opacity-[0.30] brightness-[0.7] contrast-110 saturate-[0.8]"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={POSTER}
      >
        <source src="/videos/cosmic-flower-final.webm" type="video/webm" />
        <source src="/videos/cosmic-flower-final.mp4" type="video/mp4" />
      </video>

      {/* soft silver core glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.06),transparent_40%)] mix-blend-screen" />
      {/* light vignette — keeps edges grounded without hiding the flower */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
      {/* gentle vertical depth fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/45" />
    </motion.div>
  )
}
