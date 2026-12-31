import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Eye, X, ShieldAlert, Layers, ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData'

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered =
    activeCategory === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    if (selected) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selected])

  return (
    <section id="projects" className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="04"
          eyebrow="Featured Projects"
          title="Systems, Models & Dashboards"
          subtitle="Filterable showcase across multilingual conversational BI, Explainable AI, robotics telemetry, and cloud-native geospatial rendering."
        />

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition ${
                  active
                    ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        {/* 2-Column Animated Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.32, ease: 'easeOut' }}
                className="glass-panel group relative flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-cyan-400/35"
              >
                {/* Top Gradient Hover Line */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-cyan-400 via-violet-400 to-emerald-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Thumbnail */}
                <div className="relative h-52 w-full overflow-hidden border-b border-white/10 bg-[#0b0e18]">
                  <img
                    src={project.image}
                    alt={project.shortTitle}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 top-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-400/35 bg-[#07080d]/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-200 backdrop-blur">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#07080d]/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300 backdrop-blur">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold leading-snug text-white sm:text-xl">
                    {project.shortTitle}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  {/* Metric Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.metrics.map((m) => (
                      <span
                        key={m}
                        className="rounded-md border border-emerald-400/25 bg-emerald-400/[0.08] px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Footer Actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/20"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </button>

                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-slate-300 transition hover:text-cyan-300"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-slate-300 transition hover:text-emerald-300"
                        >
                          Live
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Responsive Project Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#04060c]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-cyan-400/30 bg-[#0b0e18] shadow-2xl shadow-black/70"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#07080d]/90 text-slate-200 transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="h-56 w-full overflow-hidden border-b border-white/10 bg-[#07080d] sm:h-64">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="mb-3 flex flex-wrap gap-2">
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono text-[11px] text-cyan-300">
                    {selected.category}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 font-mono text-[11px] text-slate-300">
                    {selected.year}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold leading-tight text-white">
                  {selected.title}
                </h3>

                <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-300">
                  <div>
                    <h4 className="mb-1.5 font-mono text-xs font-semibold tracking-wider text-cyan-300 uppercase">
                      Problem Statement
                    </h4>
                    <p>{selected.problem}</p>
                  </div>

                  <div>
                    <h4 className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
                      <Layers className="h-3.5 w-3.5" />
                      Architecture &amp; Key Features
                    </h4>
                    <ul className="space-y-2">
                      {selected.architecture.map((line, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-1.5 font-mono text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                      Outcome &amp; Impact
                    </h4>
                    <p>{selected.impact}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {selected.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {selected.restrictedNote && (
                    <div className="flex items-start gap-3 rounded-xl border border-amber-400/30 bg-amber-400/[0.07] p-4 text-xs leading-relaxed text-amber-200">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                      <div>
                        <strong className="mb-1 block font-display text-sm text-amber-100">
                          Source Code &amp; Live Demo Restricted
                        </strong>
                        {selected.restrictedNote}
                      </div>
                    </div>
                  )}

                  {(selected.githubUrl || selected.demoUrl) && (
                    <div className="flex flex-wrap gap-3 border-t border-white/10 pt-5">
                      {selected.githubUrl && (
                        <a
                          href={selected.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
                        >
                          <Github className="h-4 w-4" />
                          GitHub Repository
                        </a>
                      )}
                      {selected.demoUrl && (
                        <a
                          href={selected.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-medium text-white hover:border-cyan-400/50 hover:text-cyan-200"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
