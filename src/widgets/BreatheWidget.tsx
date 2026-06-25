import { useEffect, useState, useRef } from 'react'

type Phase = 'inhale' | 'hold' | 'exhale' | 'rest'

const phases: { phase: Phase; duration: number; label: string }[] = [
  { phase: 'inhale', duration: 4000, label: 'Breathe In' },
  { phase: 'hold', duration: 4000, label: 'Hold' },
  { phase: 'exhale', duration: 4000, label: 'Breathe Out' },
  { phase: 'rest', duration: 2000, label: 'Rest' },
]

export function BreatheWidget() {
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [progress, setProgress] = useState(0)
  const startRef = useRef<number>(Date.now())
  const animRef = useRef<number | null>(null)

  const current = phases[phaseIdx]

  useEffect(() => {
    startRef.current = Date.now()
    setProgress(0)

    const animate = () => {
      const elapsed = Date.now() - startRef.current
      const p = Math.min(elapsed / current.duration, 1)
      setProgress(p)

      if (p >= 1) {
        const nextIdx = (phaseIdx + 1) % phases.length
        setPhaseIdx(nextIdx)
        return
      }

      animRef.current = requestAnimationFrame(animate)
    }

    animRef.current = requestAnimationFrame(animate)
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current) }
  }, [phaseIdx, current.duration])

  const scale = current.phase === 'inhale' ? 0.5 + progress * 0.5
    : current.phase === 'hold' ? 1
    : current.phase === 'exhale' ? 1 - progress * 0.5
    : 0.5

  const colors = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b']

  return (
    <div className="flex flex-col items-center justify-center py-4">
      <div className="relative flex items-center justify-center mb-3">
        <div
          className="rounded-full transition-all duration-300 ease-out"
          style={{
            width: `${80 * scale}px`,
            height: `${80 * scale}px`,
            background: `radial-gradient(circle, ${colors[phaseIdx]}33, transparent)`,
            border: `2px solid ${colors[phaseIdx]}`,
            boxShadow: `0 0 ${30 * scale}px ${colors[phaseIdx]}22`,
            transition: 'width 0.3s ease-out, height 0.3s ease-out',
          }}
        />
      </div>
      <div className="text-center">
        <div className="text-sm font-bold text-primary" style={{ color: colors[phaseIdx] }}>
          {current.label}
        </div>
        <div className="text-xs text-primary/40 mt-1">
          Round {Math.floor(phaseIdx / 4) + 1}
        </div>
      </div>
    </div>
  )
}
