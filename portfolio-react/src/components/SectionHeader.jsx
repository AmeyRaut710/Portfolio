import { motion } from 'framer-motion'

export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-10 max-w-2xl"
    >
      <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-cyan-300 uppercase">
        <span className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5">{index}</span>
        <span className="text-slate-500">/</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{subtitle}</p>}
    </motion.div>
  )
}
