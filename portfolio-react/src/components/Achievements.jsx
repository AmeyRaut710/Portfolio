import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, CheckCircle2, Clock, Users, ChevronDown, ChevronUp, Eye } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { ACHIEVEMENTS, CERTIFICATIONS, CERTIFICATE_VAULT, LEADERSHIP } from '../data/portfolioData'

export default function Achievements({ onOpenVaultIndex }) {
  const [showAllVault, setShowAllVault] = useState(false)
  const visibleVault = showAllVault ? CERTIFICATE_VAULT : CERTIFICATE_VAULT.slice(0, 8)

  return (
    <section id="achievements" className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="06"
          eyebrow="Achievements & Credentials"
          title="Awards, Certifications & Leadership"
          subtitle="Hackathon honors, technical credentials, a keyboard-navigable certificate vault, and campus leadership initiatives."
        />

        {/* 4-Column Amber-Tinted Achievement Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl border border-amber-400/25 bg-gradient-to-b from-amber-400/[0.08] to-white/[0.015] p-5 backdrop-blur-sm transition hover:-translate-y-1 hover:border-amber-300/50"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-amber-400/30 bg-amber-400/15 text-amber-300">
                  <Award className="h-4.5 w-4.5" />
                </span>
                <span className="font-mono text-[11px] text-amber-300/90">{item.year}</span>
              </div>
              <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
              <p className="mt-0.5 font-mono text-[11px] text-amber-200/80">{item.subtitle}</p>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* 3-Column Structured Certification Cards */}
        <div className="mt-14">
          <h3 className="mb-5 font-display text-xl font-bold text-white">
            Featured Certifications
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => {
              const done = cert.status === 'Completed'
              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="glass-panel flex flex-col justify-between rounded-xl p-5"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                        {cert.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                          done
                            ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                            : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {cert.status}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-semibold text-white">{cert.title}</h4>
                    <p className="mt-1 text-xs text-slate-400">
                      {cert.issuer} • <span className="font-mono">{cert.date}</span>
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Interactive Lazy-Loaded Certificate Vault */}
        <div className="mt-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-white">Certificate Vault</h3>
              <p className="font-mono text-xs text-slate-400">
                {CERTIFICATE_VAULT.length} verified records • click any card for full-screen
                keyboard lightbox (← → Esc)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllVault((v) => !v)}
              className="glass-panel-subtle inline-flex items-center gap-1.5 rounded-lg px-4 py-2 font-mono text-xs font-medium text-cyan-200 transition hover:border-cyan-400/40"
            >
              {showAllVault ? (
                <>
                  Collapse Vault <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Explore All ({CERTIFICATE_VAULT.length}) <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {visibleVault.map((cert, idx) => (
              <motion.button
                key={cert.src}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.3, delay: (idx % 4) * 0.04 }}
                onClick={() => onOpenVaultIndex(idx)}
                className="group glass-panel-subtle flex flex-col overflow-hidden rounded-xl p-2 text-left transition hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-white">
                  <img
                    src={cert.src}
                    alt={cert.title}
                    loading="lazy"
                    draggable="false"
                    onContextMenu={(e) => e.preventDefault()}
                    className="h-full w-full object-cover object-top select-none transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/0 transition group-hover:bg-slate-950/50">
                    <span className="inline-flex items-center gap-1 rounded-full border border-cyan-300/60 bg-slate-950/90 px-2.5 py-1 font-mono text-[10px] text-cyan-200 opacity-0 transition group-hover:opacity-100">
                      <Eye className="h-3 w-3" />
                      Inspect
                    </span>
                  </div>
                </div>
                <span className="mt-2 line-clamp-1 font-display text-xs font-semibold text-white">
                  {cert.title}
                </span>
                <span className="font-mono text-[10px] text-slate-400">{cert.category}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* 2-Column Leadership & Campus Initiatives */}
        <div className="mt-14">
          <h3 className="mb-5 font-display text-xl font-bold text-white">
            Leadership &amp; Campus Initiatives
          </h3>
          <div className="grid gap-5 md:grid-cols-2">
            {LEADERSHIP.map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel rounded-2xl border-t-2 border-t-cyan-400/60 p-6"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono text-[10px] font-medium text-cyan-200">
                    <Users className="h-3 w-3" />
                    {item.badge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{item.period}</span>
                </div>
                <h4 className="font-display text-lg font-bold text-white">{item.role}</h4>
                <p className="mt-1 text-xs font-medium text-cyan-300">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
