import { ShieldCheck, Eye, MousePointerClick } from 'lucide-react'
import Reveal from './Reveal'

const BELIEFS = [
  {
    icon: ShieldCheck,
    title: 'Design should build trust.',
    text: 'Every visual is crafted to make your brand feel credible and premium at first glance.',
  },
  {
    icon: Eye,
    title: 'Content should hold attention.',
    text: 'We edit and design for the scroll — work that earns a second look and a follow.',
  },
  {
    icon: MousePointerClick,
    title: 'Websites should convert.',
    text: 'Clean, fast, and clear pages built to turn visitors into real leads.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-container scroll-mt-32 bg-transparent px-6 py-28 md:py-36">
      <div className="grid gap-14 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <span className="text-xs tracking-[0.25em] text-accent-blue">(ABOUT)</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance text-4xl leading-[1.08] tracking-tight text-text-primary sm:text-5xl">
              A creative room for brands that want to look{' '}
              <span className="font-display italic text-accent-blue">premium</span> online.
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="text-base leading-relaxed text-muted md:pt-2">
            The Orbit Room was built for brands that need more than just content. We help businesses
            create a complete digital presence through design, video, and web. Our goal is simple —
            make brands look sharper, communicate better, and turn attention into trust.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {BELIEFS.map((b, i) => {
          const Icon = b.icon
          return (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="liquid-glass h-full rounded-3xl p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-accent-blue">
                  <Icon size={19} />
                </span>
                <h3 className="mt-5 text-xl tracking-tight text-text-primary">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{b.text}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
