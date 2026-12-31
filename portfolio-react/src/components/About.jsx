import { motion } from 'framer-motion'
import { GraduationCap, Compass, User, MapPin, Calendar } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { PROFILE, EDUCATION } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="relative px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          eyebrow="About & Education"
          title="Background, Vision & Academics"
          subtitle="Combining data analytics, business intelligence, and machine learning interpretability to drive smarter decisions."
        />

        {/* Top Row: 2 equal-height columns */}
        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs font-medium text-cyan-300">
                <User className="h-4 w-4" />
                Professional Bio
              </div>
              <div className="space-y-4 text-justify text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {PROFILE.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-violet-400/25 bg-violet-400/[0.06] p-4">
              <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-xs font-semibold text-violet-300">
                <Compass className="h-3.5 w-3.5" />
                Career Vision
              </div>
              <p className="text-sm leading-relaxed text-slate-300">{PROFILE.careerVision}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-panel rounded-2xl p-6 sm:p-8"
          >
            <div className="mb-5 font-mono text-xs font-medium tracking-wider text-emerald-300 uppercase">
              Personal Information
            </div>
            <dl className="divide-y divide-white/[0.07]">
              {PROFILE.personalInfo.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[140px_1fr] sm:items-center sm:gap-4"
                >
                  <dt className="font-mono text-xs text-slate-500">{item.label}</dt>
                  <dd className="text-sm font-medium text-slate-100">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* Bottom Row: 3 equal Education cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="glass-panel group flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1 hover:border-cyan-400/35"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300">
                    <Calendar className="h-3 w-3 text-cyan-300" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold leading-snug text-white">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{edu.institution}</p>
                <p className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                  <MapPin className="h-3 w-3" />
                  {edu.location}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">{edu.details}</p>
              </div>

              <div className="mt-5 border-t border-white/[0.08] pt-3">
                <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                  {edu.highlight}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
