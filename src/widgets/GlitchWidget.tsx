import { useEffect, useState } from 'react'

export function GlitchWidget() {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        setOffset({
          x: (Math.random() - 0.5) * 6,
          y: (Math.random() - 0.5) * 6,
        })
        setVisible(false)
        setTimeout(() => setVisible(true), 50)
      }
    }, 150)

    const cleanup = setTimeout(() => {
      clearInterval(interval)
      setOffset({ x: 0, y: 0 })
      setVisible(true)
    }, 5000)

    return () => {
      clearInterval(interval)
      clearTimeout(cleanup)
    }
  }, [])

  return (
    <div
      className="text-center py-4"
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.05s',
      }}
    >
      <div className="text-4xl mb-1" style={{ filter: `hue-rotate(${Math.random() * 360}deg)` }}>
        ⚡
      </div>
      <div className="text-accent text-sm font-bold tracking-widest" style={{ animation: 'glitch 0.15s ease-in-out infinite' }}>
        GLITCH
      </div>
      <div className="text-[10px] text-primary/40 mt-1">System instability detected</div>
    </div>
  )
}
