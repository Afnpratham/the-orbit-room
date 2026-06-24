import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export type Project = {
  name: string
  category: string
  description: string
  /** Preview image shown on the card. */
  image: string
  /** Where the card links to — a Project Room page (same tab for brand flow). */
  href: string
  /** Tailwind gradient class used as a fallback wash behind the image */
  gradient: string
  /** Extra classes for bento layout span, applied on the grid wrapper */
  span?: string
}

export default function ProjectCard({ project }: { project: Project }) {
  const { name, category, description, image, href, gradient } = project

  return (
    <motion.a
      href={href}
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="liquid-glass group relative flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl p-6"
    >
      {/* Real preview image with a gradient fallback wash behind it */}
      <div className={`absolute inset-0 ${gradient}`} />
      <img
        src={image}
        alt={name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      {/* Hover overlay */}
      <motion.div
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]"
      >
        <span className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-text-primary">
          View on Project Room
          <ArrowUpRight size={15} />
        </span>
      </motion.div>

      {/* Content */}
      <div className="relative z-[1]">
        <span className="text-[11px] uppercase tracking-[0.18em] text-accent-blue">{category}</span>
        <h3 className="mt-2 text-2xl tracking-tight text-text-primary">{name}</h3>
        <p className="mt-1.5 max-w-sm text-sm text-muted">{description}</p>
      </div>
    </motion.a>
  )
}
