import { useState, useEffect, useRef } from 'react'

interface Props {
  duration: number
  label: string
}

export function TimerWidget({ duration, label }: Props) {
  const [remaining, setRemaining] = useState(duration)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  useEffect(() => {
    if (running && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining(prev => {
          if (prev <= 1000) {
            setRunning(false)
            return 0
          }
          return prev - 1000
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const totalSec = Math.floor(remaining / 1000)
  const min = Math.floor(totalSec / 60)
  const sec = totalSec % 60
  const progress = duration > 0 ? remaining / duration : 0

  const handleReset = () => {
    clearInterval(intervalRef.current)
    setRemaining(duration)
    setRunning(false)
  }

  return (
    <div className="text-center py-3">
      <div className="flex items-center justify-center gap-1 mb-2">
        <span className="text-accent text-xs">{label}</span>
        <span className="text-xs text-primary/40">{running ? '⏳' : '⏸️'}</span>
      </div>
      <div className="text-3xl font-bold text-primary tabular-nums tracking-widest">
        {min}:{sec.toString().padStart(2, '0')}
      </div>
      <div className="w-full h-1 bg-primary/10 rounded-full mt-2 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-linear"
          style={{
            width: `${progress * 100}%`,
            background: remaining === 0
              ? '#f59e0b'
              : remaining < 10000
              ? '#ef4444'
              : '#8b5cf6',
          }}
        />
      </div>
      <div className="flex justify-center gap-2 mt-2">
        <button
          onClick={() => setRunning(!running)}
          className="text-xs px-2 py-0.5 rounded bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
        >
          {running ? 'Pause' : remaining === 0 ? 'Restart' : 'Start'}
        </button>
        {(running || remaining !== duration) && (
          <button
            onClick={handleReset}
            className="text-xs px-2 py-0.5 rounded bg-warning/10 text-warning hover:bg-warning/20 transition-colors"
          >
            Reset
          </button>
        )}
      </div>
    </div>
  )
}
