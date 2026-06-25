import { useState, useEffect, useRef, useCallback } from 'react'

type Phase = 'waiting' | 'ready' | 'go' | 'result'

export function ReactionTest() {
  const [phase, setPhase] = useState<Phase>('waiting')
  const [reactionTime, setReactionTime] = useState(0)
  const [best, setBest] = useState<number | null>(null)
  const startTime = useRef<number>(0)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const startRound = useCallback(() => {
    setPhase('ready')
    const delay = 1000 + Math.random() * 3000
    timeoutRef.current = setTimeout(() => {
      startTime.current = Date.now()
      setPhase('go')
    }, delay)
  }, [])

  const handleClick = () => {
    if (phase === 'waiting') {
      startRound()
      return
    }

    if (phase === 'ready') {
      clearTimeout(timeoutRef.current)
      setReactionTime(0)
      setPhase('result')
      setTimeout(() => {
        setPhase('waiting')
      }, 1000)
      return
    }

    if (phase === 'go') {
      const time = Date.now() - startTime.current
      setReactionTime(time)
      if (!best || time < best) setBest(time)
      setPhase('result')
    }
  }

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current)
  }, [])

  const getColor = () => {
    switch (phase) {
      case 'waiting': return 'bg-primary/10 text-primary/40'
      case 'ready': return 'bg-warning/20 text-warning'
      case 'go': return 'bg-success/20 text-success'
      case 'result': return 'bg-accent/10 text-accent'
    }
  }

  const getText = () => {
    switch (phase) {
      case 'waiting': return 'Click to start'
      case 'ready': return 'Wait for green...'
      case 'go': return 'CLICK NOW!'
      case 'result': return reactionTime === 0 ? 'Too early! Try again' : `${reactionTime}ms`
    }
  }

  return (
    <div className="py-2">
      <button
        onClick={handleClick}
        className={`w-full py-8 rounded-lg transition-all duration-200 text-sm font-bold ${getColor()}`}
      >
        {getText()}
      </button>
      {best && (
        <div className="text-[10px] text-primary/30 text-center mt-1">
          Best: {best}ms
        </div>
      )}
    </div>
  )
}
