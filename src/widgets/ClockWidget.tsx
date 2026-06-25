import { useState, useEffect } from 'react'

export function ClockWidget() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="text-center py-4">
      <div className="text-4xl font-bold text-primary tabular-nums tracking-wider">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
      <div className="text-xs text-primary/40 mt-1">
        {time.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
      </div>
      <div className="flex justify-center gap-0.5 mt-2">
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div
            key={i}
            className="w-1 h-1 rounded-full transition-colors"
            style={{
              backgroundColor: i < time.getSeconds() % 7 ? '#8b5cf6' : 'rgba(255,255,255,0.1)',
              transition: 'background-color 0.3s',
            }}
          />
        ))}
      </div>
    </div>
  )
}
