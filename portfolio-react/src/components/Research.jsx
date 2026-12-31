import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { PUBLICATIONS } from '../data/portfolioData'

const FILTERS = ['All', 'Published', '2026', '2025']

export default function Research() {
  const [filter, setFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filtered = PUBLICATIONS.filter((pub) => {
    if (filter === 'All') return true
    if (filter === 'Published') return pub.status === 'Published'
    return pub.year === filter
  })

  const visible = showAll ? filtered : filtered.slice(0, 4)

  return (
    <section id="research" className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="05"
          eyebrow="Research & Publications"
          title="IEEE Peer-Reviewed Publications"
          subtitle="Five conference research papers spanning Explainable AI, churn prediction, document verification, and educational data mining."
        />

        {/* Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((tab) => {
            const active = filter === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setFilter(tab)
                  setShowAll(false)
                }}
                className={`rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition ${
                  active
                    ? 'border-violet-400/50 bg-violet-400/15 text-violet-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>

        {/* 2-Column Publication Cards */}
        <motion.div layout className="grid gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((pub) => (
              <motion.article
                layout
                key={pub.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-violet-400/35"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                      {pub.status}
                    </span>
                    <span className="rounded-full border border-violet-400/30 bg-violet-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-violet-200">
                      {pub.year}
                    </span>
                    <span className="rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                      IEEE Xplore
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold leading-snug text-white">
                    {pub.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-slate-400">
                    {pub.authors} • <span className="text-violet-300">{pub.venue}</span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{pub.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                    <BookOpen className="h-3.5 w-3.5 text-violet-300" />
                    Indexed Conference Paper
                  </span>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-300 transition hover:text-white"
                  >
                    Read Paper
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length > 4 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="glass-panel-subtle inline-flex items-center gap-2 rounded-xl px-5 py-2.5 font-mono text-xs font-medium text-slate-200 transition hover:border-violet-400/40 hover:text-violet-200"
            >
              {showAll ? (
                <>
                  Show Fewer <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  View All {filtered.length} Publications <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
