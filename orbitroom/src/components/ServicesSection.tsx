import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

type Service = {
  tag: string
  title: string
  description: string
  video: string
}

const SERVICES: Service[] = [
  {
    tag: 'Strategy',
    title: 'Research & Insight',
    description:
      'We dig deep into culture, audience behavior, and brand positioning to discover the ideas that can turn attention into trust.',
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4',
  },
  {
    tag: 'Craft',
    title: 'Design & Execution',
    description:
      'From concept to launch, we build websites, visuals, edits, and brand systems that feel premium, clear, and memorable.',
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4',
  },
  {
    tag: 'Motion',
    title: 'Video & Creative Direction',
    description:
      'We create scroll-stopping visual stories, motion assets, reels, and campaign creatives that make brands impossible to ignore.',
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4',
  },
  {
    tag: 'Web',
    title: 'Websites & Digital Presence',
    description:
      'We design and build fast, elegant, conversion-focused websites that give your brand a sharper and more premium online presence.',
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4',
  },
]

function ServiceCardVideo({ src, title }: { src: string; title: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  const tryPlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.defaultMuted = true
    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        /* autoplay can be deferred until interaction; the card still looks premium */
      })
    }
  }, [])

  useEffect(() => {
    tryPlay()
  }, [tryPlay])

  if (failed) {
    // Graceful fallback: black/glass surface keeps the card looking premium.
    return (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),transparent_65%)]" />
    )
  }

  return (
    <video
      ref={videoRef}
      className="h-full w-full object-cover transition-[filter,transform] duration-700 [filter:grayscale(0.35)_contrast(1.05)_brightness(0.9)] group-hover:scale-105 group-hover:[filter:grayscale(0.15)_contrast(1.08)_brightness(1)]"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={title}
      onCanPlay={tryPlay}
      onLoadedData={tryPlay}
      onError={() => setFailed(true)}
    >
      <source src={src} type="video/mp4" />
    </video>
  )
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative scroll-mt-32 overflow-hidden bg-transparent px-6 py-28 md:py-40"
    >
      {/* Local atmosphere only — the page-wide flower shows through the transparent bg */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.045)_0%,transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-black/25 to-transparent" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-screen"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 24%, rgba(255,255,255,0.55) 0 1px, transparent 1.5px), radial-gradient(circle at 72% 18%, rgba(255,255,255,0.42) 0 1px, transparent 1.5px), radial-gradient(circle at 82% 68%, rgba(255,255,255,0.38) 0 1px, transparent 1.5px), radial-gradient(circle at 28% 82%, rgba(255,255,255,0.4) 0 1px, transparent 1.5px)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <h2 className="text-4xl leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
              What we{' '}
              <span className="font-display italic text-white/60">do</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/45 md:text-base">
              Creatives, videos, websites, and digital experiences built around your brand.
            </p>
          </div>
          <span className="hidden text-sm text-white/35 md:block">Our services</span>
        </motion.div>

        {/* Cards grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-100px' }}
              whileHover={{ y: -6 }}
              className="liquid-glass group rounded-3xl bg-white/[0.025] transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06]"
            >
              {/* Video area */}
              <div className="relative aspect-video overflow-hidden">
                <ServiceCardVideo src={service.video} title={service.title} />
                {/* Cinematic gradient overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                {/* Subtle shine on hover */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              </div>

              {/* Body */}
              <div className="p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.25em] text-white/35">
                    {service.tag}
                  </span>
                  <span className="liquid-glass rounded-full p-2 text-white/60 transition-transform duration-300 group-hover:scale-105 group-hover:text-white">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
                <h3 className="mb-3 mt-4 text-xl tracking-tight text-white md:text-2xl">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/50">{service.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-16 flex flex-col items-center gap-5 text-center"
        >
          <p className="font-display text-2xl italic text-white/70 md:text-3xl">
            Need something custom?
          </p>
          <a
            href="#contact"
            className="liquid-glass inline-flex items-center gap-2 rounded-full px-8 py-3 text-sm font-medium text-white transition hover:bg-white/5"
          >
            Start a Project
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
