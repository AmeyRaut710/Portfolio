import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Copy, Check, Github, Linkedin, Send } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { PROFILE } from '../data/portfolioData'

export default function Contact() {
  const [copiedField, setCopiedField] = useState(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(label)
      setTimeout(() => setCopiedField(null), 1800)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const formData = new FormData(form)
    try {
      const res = await fetch('https://formsubmit.co/ajax/6bb5b0416aa6c13d0a555bbc8b44295b', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="relative px-4 pt-20 pb-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's Connect & Collaborate"
          subtitle="Open to internships, full-time Data Analyst, Business Analyst, and ML opportunities, as well as research collaborations."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Copy-to-Clipboard Cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => handleCopy('email', PROFILE.email)}
              className="glass-panel flex w-full items-center justify-between gap-4 rounded-2xl p-5 text-left transition hover:border-cyan-400/40"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-500">Email (click to copy)</p>
                  <p className="truncate text-sm font-medium text-white">{PROFILE.email}</p>
                </div>
              </div>
              <span className="shrink-0 text-slate-400">
                {copiedField === 'email' ? (
                  <Check className="h-4.5 w-4.5 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              onClick={() => handleCopy('phone', PROFILE.phone)}
              className="glass-panel flex w-full items-center justify-between gap-4 rounded-2xl p-5 text-left transition hover:border-emerald-400/40"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                  <Phone className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-500">Phone (click to copy)</p>
                  <p className="truncate text-sm font-medium text-white">{PROFILE.phone}</p>
                </div>
              </div>
              <span className="shrink-0 text-slate-400">
                {copiedField === 'phone' ? (
                  <Check className="h-4.5 w-4.5 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </span>
            </motion.button>

            <div className="glass-panel flex items-center gap-3.5 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-400/10 text-violet-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="font-mono text-[11px] text-slate-500">Location</p>
                <p className="text-sm font-medium text-white">{PROFILE.location}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel-subtle inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel-subtle inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-violet-400/40 hover:text-violet-300"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="_captcha" value="false" />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block font-mono text-xs text-slate-400">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-white/10 bg-[#0b0e18] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-slate-400">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0b0e18] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block font-mono text-xs text-slate-400">
                  Subject
                </label>
                <input
                  id="subject"
                  name="_subject"
                  type="text"
                  required
                  placeholder="Opportunity / Research / Project Discussion"
                  className="w-full rounded-xl border border-white/10 bg-[#0b0e18] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block font-mono text-xs text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#0b0e18] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/40"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:shadow-cyan-400/35 disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'sent' && (
                <p className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-xs text-emerald-300">
                  Message sent successfully! I will get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-2.5 text-xs text-rose-300">
                  Could not send right now. Please email directly at {PROFILE.email}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
