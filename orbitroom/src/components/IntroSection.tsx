import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Reveal from './Reveal'

/**
 * A muted preview that only plays while it is on screen, so adding portfolio
 * clips here never competes with the cosmic-flower background for decode time.
 */
function PreviewVideo({
  src,
  poster,
  showPlayBadge = false,
}: {
  src: string
  poster: string
  showPlayBadge?: boolean
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.4) {
          v.play()
            .then(() => setPlaying(true))
            .catch(() => {})
        } else {
          v.pause()
        }
      },
      { threshold: [0, 0.4, 1] },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl">
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        className="h-full w-full object-cover"
      />
      {showPlayBadge && (
        <span
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            playing ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-bg">
            <Play size={18} className="ml-0.5 fill-bg" />
          </span>
        </span>
      )}
    </div>
  )
}

/** Small portfolio previews shown floating next to the statement. */
function CreativeMock() {
  return (
    <div className="liquid-glass aspect-[4/5] w-full rounded-2xl p-3">
      <img
        src="/portfolio/showcase/design-sample.jpg"
        alt="Creative design sample"
        loading="lazy"
        className="h-full w-full rounded-xl object-cover"
      />
    </div>
  )
}

function VideoMock() {
  return (
    <div className="liquid-glass aspect-video w-full rounded-2xl p-3">
      <PreviewVideo
        src="/portfolio/showcase/website-preview-6.mp4"
        poster="/portfolio/showcase/website-preview-6-poster.jpg"
        showPlayBadge
      />
    </div>
  )
}

function WebMock() {
  return (
    <div className="liquid-glass aspect-[5/4] w-full rounded-2xl p-3">
      <PreviewVideo
        src="/portfolio/showcase/project-preview.mp4"
        poster="/portfolio/showcase/project-preview-poster.jpg"
      />
    </div>
  )
}

export default function IntroSection() {
  return (
    <section id="intro" className="mx-auto max-w-container px-6 py-28 md:py-36">
      <div className="grid items-center gap-14 md:grid-cols-2 md:gap-10">
        {/* Left: editorial statement */}
        <div>
          <Reveal>
            <span className="text-xs tracking-[0.25em] text-accent-blue">(THE STUDIO)</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance text-4xl leading-[1.05] tracking-tight text-text-primary sm:text-5xl">
              We build the digital presence your brand{' '}
              <span className="font-display italic text-accent-blue">deserves.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              The Orbit Room brings design, video, and web together so your brand feels consistent
              everywhere — from social media to your website.
            </p>
          </Reveal>
        </div>

        {/* Right: floating mockups */}
        <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4">
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="col-span-1 mt-8 animate-float"
          >
            <CreativeMock />
          </motion.div>
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="col-span-1 animate-float"
            style={{ animationDelay: '-2s' }}
          >
            <WebMock />
          </motion.div>
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 200, damping: 18 }}
            className="col-span-2 animate-float"
            style={{ animationDelay: '-4s' }}
          >
            <VideoMock />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
