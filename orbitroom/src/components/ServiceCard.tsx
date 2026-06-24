import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export type Service = {
  index: string
  title: string
  description: string
  examples: string[]
  icon: LucideIcon
  /** Abstract visual placeholder for the service */
  visual: ReactNode
}

export default function ServiceCard({ service }: { service: Service }) {
  const { index, title, description, examples, icon: Icon, visual } = service

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className="liquid-glass group flex flex-col rounded-3xl p-6 md:p-7"
    >
      {/* Visual placeholder */}
      <div className="mb-6 overflow-hidden rounded-2xl">{visual}</div>

      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-accent-blue transition-colors group-hover:bg-white/10">
          <Icon size={18} />
        </span>
        <span className="font-display text-2xl italic text-muted/60">{index}</span>
      </div>

      <h3 className="mt-5 text-2xl tracking-tight text-text-primary">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {examples.map((ex) => (
          <li
            key={ex}
            className="rounded-full border border-stroke bg-white/[0.02] px-3 py-1.5 text-xs text-text-primary/80"
          >
            {ex}
          </li>
        ))}
      </ul>
    </motion.article>
  )
}
