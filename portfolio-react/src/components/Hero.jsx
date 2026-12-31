import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDownRight, Github, Linkedin, Mail, FileDown } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const STAT_ACCENTS = {
  cyan: 'text-cyan-300 border-cyan-400/25 bg-cyan-400/[0.06]',
  violet: 'text-violet-300 border-violet-400/25 bg-violet-400/[0.06]',
  emerald: 'text-emerald-300 border-emerald-400/25 bg-emerald-400/[0.06]',
  amber: 'text-amber-300 border-amber-400/25 bg-amber-400/[0.06]',
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pt-28 pb-16 sm:px-6 lg:px-8 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            {PROFILE.availability}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4rem] lg:leading-[1.05]"
          >
            {PROFILE.name}
            <span className="bg-gradient-to-r from-cyan-300 via-violet-300 to-emerald-300 bg-clip-text text-transparent">
              .
            </span>
          </motion.h1>

          {/* Animated Cycling Role Title */}
          <div className="mt-3 flex h-9 items-center overflow-hidden sm:h-11">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="font-mono text-base font-medium text-cyan-300 sm:text-xl"
              >
                <span className="text-slate-500">&gt; </span>
                {PROFILE.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base"
          >
            {PROFILE.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:shadow-cyan-400/35"
            >
              Explore Projects
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Amey_Raut_Resume.pdf"
              className="glass-panel-subtle inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-200"
            >
              <FileDown className="h-4 w-4 text-cyan-300" />
              Download Resume
            </a>
          </motion.div>

          {/* 2x2 Mobile / 4-col Desktop Quick Stats Strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {PROFILE.stats.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-xl border px-3.5 py-3 backdrop-blur-sm transition hover:-translate-y-0.5 ${STAT_ACCENTS[stat.accent]}`}
              >
                <div className="font-display text-2xl font-bold tracking-tight">{stat.value}</div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel-subtle inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel-subtle inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-400/40 hover:text-violet-300"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-panel-subtle inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-emerald-400/40 hover:text-emerald-300"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </motion.div>
        </div>

        {/* Right Column: Gradient Portrait + macOS Terminal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="flex flex-col gap-4 lg:col-span-5"
        >
          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[370px]">
            <div className="rounded-2xl bg-gradient-to-br from-cyan-400/50 via-violet-500/40 to-emerald-400/40 p-[1.5px] shadow-2xl shadow-cyan-500/10">
              <div className="relative overflow-hidden rounded-[15px] bg-[#0c0f1a]">
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.name}
                  className="aspect-square w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#07080d]/90 via-[#07080d]/35 to-transparent p-4">
                  <p className="font-mono text-[11px] text-cyan-300">{PROFILE.location}</p>
                  <p className="font-display text-sm font-semibold text-white">
                    B.Tech CSE • Adani Institute (DMIHER)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* macOS-style Developer Terminal Card */}
          <div className="glass-panel overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">researcher_profile.py</span>
              <span className="font-mono text-[10px] text-emerald-400">UTF-8</span>
            </div>

            <div className="overflow-x-auto p-4 font-mono text-[11.5px] leading-relaxed sm:text-xs">
              <p className="text-slate-500">
                <span className="text-violet-300">profile</span> = {'{'}
              </p>
              {PROFILE.terminalLines.map((line) => (
                <p key={line.key} className="pl-4 whitespace-nowrap">
                  <span className="text-cyan-300">"{line.key}"</span>
                  <span className="text-slate-500">: </span>
                  <span
                    className={
                      line.type === 'str'
                        ? 'text-emerald-300'
                        : line.type === 'num'
                          ? 'text-amber-300'
                          : line.type === 'bool'
                            ? 'text-violet-300'
                            : 'text-sky-200'
                    }
                  >
                    {line.val}
                  </span>
                  <span className="text-slate-500">,</span>
                </p>
              ))}
              <p className="text-slate-500">{'}'}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
