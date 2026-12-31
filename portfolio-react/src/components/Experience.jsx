import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, ShieldAlert, ChevronDown, Eye, Sparkles } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { EXPERIENCES } from '../data/portfolioData'

export default function Experience({ onOpenCertificate }) {
  const [expandedChip, setExpandedChip] = useState(null)

  return (
    <section id="experience" className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          title="Industry & Research Internships"
          subtitle="Hands-on engineering contributions across national space remote sensing infrastructure and responsive web systems."
        />

        <div className="relative border-l border-white/15 pl-6 sm:pl-10">
          <div className="space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Cyan Node */}
                <span className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#07080d] bg-cyan-400 shadow-[0_0_14px_rgba(56,189,248,0.85)] sm:-left-[47px]" />

                <div className="glass-panel rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                          <Sparkles className="h-3 w-3" />
                          {exp.badge}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                          <Calendar className="h-3 w-3 text-violet-300" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                          <MapPin className="h-3 w-3 text-emerald-300" />
                          {exp.location}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                      <p className="mt-1 font-medium text-cyan-300">{exp.organization}</p>

                      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-300">
                        {exp.highlights.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Interactive Clickable Framework Chips */}
                      {exp.techChips.length > 0 && (
                        <div className="mt-6">
                          <p className="mb-2.5 font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                            Interactive Modules — click to inspect technical scope
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {exp.techChips.map((chip) => {
                              const active = expandedChip === `${exp.id}:${chip.name}`
                              return (
                                <button
                                  key={chip.name}
                                  type="button"
                                  onClick={() =>
                                    setExpandedChip(active ? null : `${exp.id}:${chip.name}`)
                                  }
                                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                                    active
                                      ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                                      : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyan-400/35 hover:text-cyan-200'
                                  }`}
                                >
                                  {chip.name}
                                  <ChevronDown
                                    className={`h-3.5 w-3.5 transition-transform ${active ? 'rotate-180' : ''}`}
                                  />
                                </button>
                              )
                            })}
                          </div>

                          <AnimatePresence mode="wait">
                            {exp.techChips.map(
                              (chip) =>
                                expandedChip === `${exp.id}:${chip.name}` && (
                                  <motion.div
                                    key={chip.name}
                                    initial={{ opacity: 0, height: 0, y: -6 }}
                                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                                    exit={{ opacity: 0, height: 0, y: -6 }}
                                    transition={{ duration: 0.25 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="mt-3 rounded-xl border border-cyan-400/25 bg-[#0a0f1d]/90 p-4">
                                      <h4 className="font-display text-sm font-semibold text-white">
                                        {chip.name}
                                      </h4>
                                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                                        {chip.summary}
                                      </p>
                                      <div className="mt-3 flex flex-wrap gap-1.5">
                                        {chip.stack.map((s) => (
                                          <span
                                            key={s}
                                            className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-cyan-200"
                                          >
                                            {s}
                                          </span>
                                        ))}
                                      </div>
                                      <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-400/25 bg-amber-400/[0.06] p-2.5 text-[11px] text-amber-200">
                                        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                                        <span>{chip.ipNote}</span>
                                      </div>
                                    </div>
                                  </motion.div>
                                )
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>

                    {/* Clickable Certificate Thumbnail */}
                    {exp.certificate && (
                      <button
                        type="button"
                        onClick={() => onOpenCertificate(exp.certificate)}
                        className="group glass-panel-subtle flex w-full max-w-[230px] shrink-0 flex-col items-center rounded-xl p-3 text-left transition hover:-translate-y-1 hover:border-cyan-400/40"
                      >
                        <div className="relative w-full overflow-hidden rounded-lg border border-white/10 bg-white">
                          <img
                            src={exp.certificate.image}
                            alt={exp.certificate.title}
                            draggable="false"
                            onContextMenu={(e) => e.preventDefault()}
                            className="aspect-[3/4] w-full object-cover object-top select-none transition duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 transition group-hover:bg-slate-950/45">
                            <span className="inline-flex scale-90 items-center gap-1.5 rounded-full border border-cyan-300/60 bg-slate-950/85 px-3 py-1 font-mono text-[11px] text-cyan-200 opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
                              <Eye className="h-3.5 w-3.5" />
                              View
                            </span>
                          </div>
                        </div>
                        <span className="mt-2.5 font-display text-xs font-semibold text-white">
                          {exp.certificate.title}
                        </span>
                        <span className="font-mono text-[10px] text-cyan-300">
                          Click to preview
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
