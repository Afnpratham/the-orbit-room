import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion'

const POSTER = '/videos/cosmic-flower-final-poster.jpg'
const HAVE_CURRENT_DATA = 2

// Single new full-frame flower video (stars already fill the frame to the
// edges) used across all breakpoints. Kept in the same map shape so the
// responsive-selection + mp4/webm fallback logic below stays intact.
const FLOWER_VIDEO = {
  mp4: '/videos/cosmic-flower-final.mp4',
  webm: '/videos/cosmic-flower-final.webm',
}

const VIDEO_ASSETS = {
  mobile: FLOWER_VIDEO,
  desktop: FLOWER_VIDEO,
  large: FLOWER_VIDEO,
}

function chooseVideoSrc() {
  if (typeof window === 'undefined') return VIDEO_ASSETS.desktop.mp4

  const asset = window.matchMedia('(max-width: 767px)').matches
    ? VIDEO_ASSETS.mobile
    : window.matchMedia('(min-width: 1800px)').matches
      ? VIDEO_ASSETS.large
      : VIDEO_ASSETS.desktop

  const probe = document.createElement('video')
  const canPlayMp4 =
    probe.canPlayType('video/mp4; codecs="avc1.640028"') || probe.canPlayType('video/mp4')

  return canPlayMp4 ? asset.mp4 : asset.webm
}

function getFallbackSrc(src: string) {
  if (src.endsWith('.mp4')) return src.replace('.mp4', '.webm')
  if (src.endsWith('.webm')) return src.replace('.webm', '.mp4')
  return VIDEO_ASSETS.desktop.mp4
}

/**
 * Cinematic hero flower. The whole layer is FIXED to the viewport so it does
 * not scroll away like normal page content — instead, as the user scrolls
 * through the hero it gently recedes (scales down + fades) and merges into the
 * subtle global SiteAtmosphere behind the rest of the page. The flower uses
 * object-contain so petals are never cropped, with a blurred duplicate behind
 * the sharp video to create a soft glass shine around the petals.
 */
export default function CosmicFlowerBackground() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const glowRef = useRef<HTMLVideoElement>(null)
  const retryRef = useRef<number | null>(null)
  const retryCountRef = useRef(0)
  const fallbackTriedRef = useRef(false)
  const [videoSrc, setVideoSrc] = useState(chooseVideoSrc)
  const [videoVisible, setVideoVisible] = useState(false)

  /* ── Scroll-driven recede: stays centered, never translates strongly up ── */
  const [viewportH, setViewportH] = useState(() =>
    typeof window === 'undefined' ? 800 : window.innerHeight,
  )
  useEffect(() => {
    const onResize = () => setViewportH(window.innerHeight)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const { scrollY } = useScroll()
  const scale = useTransform(scrollY, [0, viewportH], [1, 0.92])
  const opacity = useTransform(scrollY, [0, viewportH], [1, 0.38])
  const y = useTransform(scrollY, [0, viewportH], ['0%', '3%'])
  const brightness = useTransform(scrollY, [0, viewportH * 0.7, viewportH], [1, 0.95, 0.84])
  const blur = useTransform(scrollY, [0, viewportH * 0.8, viewportH], ['0px', '0px', '2px'])
  const wrapperFilter = useMotionTemplate`brightness(${brightness}) blur(${blur})`

  const clearRetry = useCallback(() => {
    if (retryRef.current !== null) {
      window.clearTimeout(retryRef.current)
      retryRef.current = null
    }
  }, [])

  const syncVideoVisibility = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    setVideoVisible(!video.paused && video.readyState >= HAVE_CURRENT_DATA)
  }, [])

  const schedulePlayRetry = useCallback(
    (delay = 700) => {
      clearRetry()
      if (document.visibilityState !== 'visible' || retryCountRef.current >= 6) return

      retryCountRef.current += 1
      retryRef.current = window.setTimeout(() => {
        retryRef.current = null
        const video = videoRef.current
        if (video && video.paused) {
          void video.play().then(syncVideoVisibility).catch(syncVideoVisibility)
        }
      }, delay)
    },
    [clearRetry, syncVideoVisibility],
  )

  const tryPlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    video.muted = true
    video.defaultMuted = true
    video.playsInline = true

    // Decorative glow duplicate — best-effort, never blocks the main video.
    const glow = glowRef.current
    if (glow) {
      glow.muted = true
      glow.defaultMuted = true
      glow.playsInline = true
      void glow.play().catch(() => {})
    }

    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          retryCountRef.current = 0
          syncVideoVisibility()
        })
        .catch(() => {
          syncVideoVisibility()
          schedulePlayRetry()
        })
    }
  }, [schedulePlayRetry, syncVideoVisibility])

  useEffect(() => {
    const mediaQueries = [
      window.matchMedia('(max-width: 767px)'),
      window.matchMedia('(min-width: 1800px)'),
    ]
    const updateVideoSrc = () => {
      fallbackTriedRef.current = false
      setVideoSrc(chooseVideoSrc())
    }

    mediaQueries.forEach((query) => query.addEventListener('change', updateVideoSrc))
    updateVideoSrc()

    return () => {
      mediaQueries.forEach((query) => query.removeEventListener('change', updateVideoSrc))
    }
  }, [])

  useEffect(() => {
    clearRetry()
    retryCountRef.current = 0
    setVideoVisible(false)

    const video = videoRef.current
    if (video) {
      video.load()
    }
    const glow = glowRef.current
    if (glow) {
      glow.load()
    }

    tryPlay()

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        retryCountRef.current = 0
        tryPlay()
      }
    }
    const handleFirstInteraction = () => {
      retryCountRef.current = 0
      tryPlay()
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('pointerdown', handleFirstInteraction, { once: true, passive: true })
    window.addEventListener('touchstart', handleFirstInteraction, { once: true, passive: true })
    window.addEventListener('keydown', handleFirstInteraction, { once: true })

    return () => {
      clearRetry()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('pointerdown', handleFirstInteraction)
      window.removeEventListener('touchstart', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
    }
  }, [clearRetry, tryPlay, videoSrc])

  const handlePlaybackStarted = useCallback(() => {
    retryCountRef.current = 0
    setVideoVisible(true)
  }, [])

  const handlePlaybackInterrupted = useCallback(() => {
    syncVideoVisibility()
    schedulePlayRetry(900)
  }, [schedulePlayRetry, syncVideoVisibility])

  const handleVideoError = useCallback(() => {
    setVideoVisible(false)
    if (!fallbackTriedRef.current) {
      fallbackTriedRef.current = true
      setVideoSrc((current) => getFallbackSrc(current))
      return
    }
    schedulePlayRetry(1200)
  }, [schedulePlayRetry])

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden"
      style={{ scale, opacity, y, filter: wrapperFilter }}
      aria-hidden="true"
    >
      <img
        src={POSTER}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        draggable="false"
      />

      {/* Soft glass shine — blurred duplicate behind the sharp video */}
      <video
        ref={glowRef}
        className={`absolute inset-0 h-full w-full scale-[1.03] object-cover object-center transition-opacity duration-700 ${
          videoVisible ? 'opacity-[0.28]' : 'opacity-0'
        }`}
        style={{ filter: 'blur(18px) brightness(1.5) contrast(1.2)', mixBlendMode: 'screen' }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={POSTER}
        src={videoSrc}
        tabIndex={-1}
      />

      {/* Sharp, bright, majestic front layer */}
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full scale-[1.03] object-cover object-center transition-opacity duration-700 ${
          videoVisible ? 'opacity-[0.97]' : 'opacity-0'
        }`}
        style={{ filter: 'brightness(1.22) contrast(1.16) saturate(0.95) grayscale(0.15)' }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={POSTER}
        src={videoSrc}
        onCanPlay={tryPlay}
        onLoadedData={tryPlay}
        onPlaying={handlePlaybackStarted}
        onTimeUpdate={handlePlaybackStarted}
        onStalled={handlePlaybackInterrupted}
        onWaiting={handlePlaybackInterrupted}
        onPause={handlePlaybackInterrupted}
        onError={handleVideoError}
      />

      {/* Premium glow overlays — silver shine, warm center, soft vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,255,255,0.16),transparent_36%)] mix-blend-screen" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(255,210,170,0.14),transparent_18%)] mix-blend-screen" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_34%,rgba(0,0,0,0.6)_100%)]" />
      {/* Readability scrim between the full-bleed video and the overlaid text */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/55" />
    </motion.div>
  )
}
