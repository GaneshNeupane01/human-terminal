import type { ReactNode } from 'react'

export function TypingText({ text, delay = 30 }: { text: string; delay?: number }) {
  const chars = text.split('')
  return (
    <span>
      {chars.map((char, i) => (
        <span
          key={i}
          className="inline"
          style={{ animation: `fadeIn 0.1s ease forwards`, animationDelay: `${i * delay}ms` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  )
}

export function asciiArt(): string {
  const arts = [
    `    ╔══════════════╗
    ║  HUMAN        ║
    ║  TERMINAL     ║
    ╚══════════════╝`,
    `    ✦  ⋆  ☾  ⋆  ✦
  〜  terminal  〜
    ✦  ⋆  ☾  ⋆  ✦`,
    `  ⎧ ⎨ ⎩  H U M A N  ⎧ ⎨ ⎩
    ⌜TERMINAL⌟`,
  ]
  return arts[Math.floor(Math.random() * arts.length)]
}

export function formatTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000)
  const min = Math.floor(totalSec / 60)
  const sec = totalSec % 60
  return `${min}:${sec.toString().padStart(2, '0')}`
}
