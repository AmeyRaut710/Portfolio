import { motion } from 'framer-motion'
import { Code2, BrainCircuit, BarChart3, Cloud } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { SKILL_CATEGORIES } from '../data/portfolioData'

const ICONS = {
  Code2,
  BrainCircuit,
  BarChart3,
  Cloud,
}

const ACCENT_MAP = {
  cyan: {
    icon: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-300',
    badge: 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300',
    pill: 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200',
    topLine: 'from-cyan-400/70 to-transparent',
  },
  violet: {
    icon: 'border-violet-400/30 bg-violet-400/10 text-violet-300',
    badge: 'border-violet-400/25 bg-violet-400/10 text-violet-300',
    pill: 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-violet-400/50 hover:bg-violet-400/10 hover:text-violet-200',
    topLine: 'from-violet-400/70 to-transparent',
  },
  emerald: {
    icon: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    badge: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
    pill: 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-emerald-400/50 hover:bg-emerald-400/10 hover:text-emerald-200',
    topLine: 'from-emerald-400/70 to-transparent',
  },
  amber: {
    icon: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    badge: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
    pill: 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-200',
    topLine: 'from-amber-400/70 to-transparent',
  },
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Core Stack & Capabilities"
          subtitle="Structured toolkit across data analytics, explainable ML, business intelligence, and cloud-native geospatial engineering."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = ICONS[cat.icon] || Code2
            const theme = ACCENT_MAP[cat.accent]
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="glass-panel group relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1 hover:border-white/20"
              >
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r ${theme.topLine}`} />

                <div className="mb-5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${theme.icon}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-semibold text-white">{cat.title}</h3>
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${theme.badge}`}>
                    {cat.skills.length} skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                      className={`cursor-default rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${theme.pill}`}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
