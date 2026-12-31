import { useEffect, useState } from 'react'

export default function Spotlight() {
  const [pos, setPos] = useState({ x: -1000, y: -1000 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return

    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setActive(true)
    }
    const handleLeave = () => setActive(false)

    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.07), transparent 65%)`,
      }}
    />
  )
}
