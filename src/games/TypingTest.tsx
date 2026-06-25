import { useState, useEffect, useRef, useCallback } from 'react'

const samples = [
  "The quick brown fox jumps over the lazy dog",
  "A journey of a thousand miles begins with a single step",
  "To be or not to be that is the question",
  "In the middle of difficulty lies opportunity",
  "Simplicity is the ultimate sophistication",
  "The only way to do great work is to love what you do",
  "Stay hungry stay foolish",
  "Everything you can imagine is real",
]

export function TypingTest() {
  const [text] = useState(() => samples[Math.floor(Math.random() * samples.length)])
  const [input, setInput] = useState('')
  const [startTime, setStartTime] = useState<number | null>(null)
  const [endTime, setEndTime] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const reset = useCallback(() => {
    const newText = samples[Math.floor(Math.random() * samples.length)]
    setInput('')
    setStartTime(null)
    setEndTime(null)
    window.location.reload()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    if (!startTime) setStartTime(Date.now())
    setInput(val)

    if (val === text) {
      setEndTime(Date.now())
    }
  }

  const wpm = startTime && endTime
    ? Math.round((text.split(' ').length / ((endTime - startTime) / 60000)))
    : 0

  const accuracy = text.split('').reduce((acc, char, i) => {
    return acc + (input[i] === char ? 1 : 0)
  }, 0)

  return (
    <div className="py-2">
      <div className="text-xs text-primary/80 mb-2 leading-relaxed">
        {text.split('').map((char, i) => {
          let color = 'text-primary/40'
          if (i < input.length) {
            color = input[i] === char ? 'text-success' : 'text-warning'
          }
          return <span key={i} className={color}>{char}</span>
        })}
      </div>
      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={handleChange}
        disabled={!!endTime}
        placeholder="Type the text above..."
        className="w-full bg-primary/5 text-primary text-xs px-2 py-1 rounded outline-none border border-primary/10 focus:border-accent/50 transition-colors placeholder-primary/20"
      />
      {endTime && (
        <div className="mt-2 flex items-center gap-3">
          <span className="text-accent text-xs font-bold">{wpm} wpm</span>
          <span className="text-success text-xs">{Math.round(accuracy / text.length * 100)}% accuracy</span>
          <button onClick={reset} className="text-[10px] text-primary/40 hover:text-primary/60">Try again</button>
        </div>
      )}
    </div>
  )
}
