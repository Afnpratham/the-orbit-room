import Reveal from './Reveal'
import ProjectCard, { type Project } from './ProjectCard'
import { ArrowUpRight } from 'lucide-react'
import { PROJECT_ROOM_URL, projectRoomUrl } from '../config/site'

/**
 * A curated 6-project preview. The full archive lives on Project Room, so each
 * card links across to its case-study page (same tab for a smooth brand flow).
 */
const PROJECTS: Project[] = [
  {
    name: 'The Orbit Room',
    category: 'Website Development',
    description: 'The studio site itself — art direction, motion, and a cosmic-floral identity.',
    image: '/portfolio/thumbnails/orbit-room-preview.jpg',
    href: projectRoomUrl('/work/orbit-room'),
    gradient: 'bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.10),rgba(12,12,13,0.92))]',
    span: 'md:col-span-2',
  },
  {
    name: 'Companioo',
    category: 'Website Development',
    description: 'A warm, human campaign landing page built around connection and care.',
    image: '/portfolio/thumbnails/companioo-preview.jpg',
    href: projectRoomUrl('/work/companioo'),
    gradient: 'bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.11),rgba(14,14,15,0.92))]',
  },
  {
    name: 'Vedapix Campaigns',
    category: 'Creative Design',
    description: 'Premium brand-story creatives — concept to final frame for an animation studio.',
    image: '/portfolio/creatives/vedapix-brand-campaign.jpg',
    href: PROJECT_ROOM_URL,
    gradient: 'bg-[radial-gradient(circle_at_40%_70%,rgba(255,255,255,0.09),rgba(13,13,14,0.92))]',
  },
  {
    name: 'AFN Cinema Films',
    category: 'Video Editing',
    description: 'Cinematic short films and edits — Breaking In, Breaking Out, and Bandhan.',
    image: '/portfolio/thumbnails/breaking-in-poster.jpg',
    href: projectRoomUrl('/work/breaking-in'),
    gradient: 'bg-[radial-gradient(circle_at_60%_40%,rgba(255,255,255,0.10),rgba(12,12,13,0.92))]',
  },
  {
    name: 'CGPA Path',
    category: 'Website Development',
    description: 'A clean product web app that helps students plan and hit their target CGPA.',
    image: '/portfolio/thumbnails/cgpa-path-preview.jpg',
    href: projectRoomUrl('/work/cgpapath'),
    gradient: 'bg-[radial-gradient(circle_at_30%_60%,rgba(255,255,255,0.09),rgba(14,14,15,0.92))]',
  },
  {
    name: 'Jarvis',
    category: 'Website Development',
    description: 'A cinematic AI automation interface — local command core, dark and precise.',
    image: '/portfolio/thumbnails/jarvis-preview.jpg',
    href: projectRoomUrl('/work/jarvis'),
    gradient: 'bg-[radial-gradient(circle_at_70%_60%,rgba(255,255,255,0.11),rgba(13,13,14,0.92))]',
    span: 'md:col-span-2',
  },
]

export default function SelectedWork() {
  return (
    <section id="work" className="mx-auto max-w-container scroll-mt-32 bg-transparent px-6 py-28 md:py-36">
      <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal>
            <span className="text-xs tracking-[0.25em] text-accent-blue">(SELECTED WORK)</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance text-4xl leading-[1.05] tracking-tight text-text-primary sm:text-5xl">
              Selected <span className="font-display italic text-accent-blue">Work</span>
            </h2>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            A collection of creatives, videos, and websites built for modern brands.
          </p>
        </Reveal>
      </div>

      <div className="grid auto-rows-fr gap-5 md:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 0.08} className={p.span}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-12 flex justify-center">
          <a
            href={PROJECT_ROOM_URL}
            className="liquid-glass group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-text-primary transition-transform duration-300 hover:scale-[1.03]"
          >
            View Full Portfolio
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
