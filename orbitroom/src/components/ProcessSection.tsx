import Reveal from './Reveal'

const STEPS = [
  {
    no: '01',
    title: 'Understand',
    text: 'We study your brand, audience, offer, and goals.',
  },
  {
    no: '02',
    title: 'Create',
    text: 'We design creatives, edit videos, and build websites around your brand direction.',
  },
  {
    no: '03',
    title: 'Launch',
    text: 'We deliver polished assets that help your brand look professional and ready for growth.',
  },
]

export default function ProcessSection() {
  return (
    <section id="process" className="mx-auto max-w-container px-6 py-28 md:py-36">
      <div className="mb-14 max-w-xl">
        <Reveal>
          <span className="text-xs tracking-[0.25em] text-accent-blue">(HOW WE WORK)</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 text-balance text-4xl leading-[1.05] tracking-tight text-text-primary sm:text-5xl">
            A simple process, a{' '}
            <span className="font-display italic text-accent-blue">premium</span> result.
          </h2>
        </Reveal>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.no} delay={i * 0.1}>
            <div className="liquid-glass h-full rounded-3xl p-7">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-5xl italic accent-text">{s.no}</span>
                <span className="h-2 w-2 rounded-full bg-accent-blue" />
              </div>
              <h3 className="mt-6 text-2xl tracking-tight text-text-primary">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
