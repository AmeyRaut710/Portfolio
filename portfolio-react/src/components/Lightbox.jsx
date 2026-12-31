import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && items[currentIndex]
  const current = isOpen ? items[currentIndex] : null
  const hasMultiple = items.length > 1

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (hasMultiple && e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length)
      if (hasMultiple && e.key === 'ArrowLeft')
        onNavigate((currentIndex - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, currentIndex, hasMultiple, items.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#04060c]/92 p-4 backdrop-blur-md"
        >
          {/* Header Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-3 flex w-full max-w-4xl items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0b0e18]/90 px-4 py-2.5"
          >
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-white">
                {current.title}
              </p>
              <p className="font-mono text-[11px] text-cyan-300">
                {current.subtitle || current.category}
                {hasMultiple && ` • ${currentIndex + 1} / ${items.length}`}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition hover:border-cyan-400 hover:bg-cyan-400 hover:text-slate-950"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Image Frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
            className="relative flex max-h-[78dvh] w-full max-w-4xl items-center justify-center"
          >
            {hasMultiple && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
                aria-label="Previous certificate"
                className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#07080d]/85 text-white transition hover:border-cyan-400 hover:text-cyan-300"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={current.src || current.image}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              src={current.src || current.image}
              alt={current.title}
              draggable="false"
              onContextMenu={(e) => e.preventDefault()}
              className="max-h-[78dvh] w-auto max-w-full rounded-xl border border-white/15 bg-white object-contain shadow-2xl select-none"
            />

            {hasMultiple && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next certificate"
                className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#07080d]/85 text-white transition hover:border-cyan-400 hover:text-cyan-300"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
