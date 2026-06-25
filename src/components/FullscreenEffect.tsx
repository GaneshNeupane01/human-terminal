import { useEffect, useRef, useState } from 'react'
import { terminalStore } from '../store/terminalStore'

function CodeRainEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    canvas.width = window.innerWidth * devicePixelRatio
    canvas.height = window.innerHeight * devicePixelRatio
    ctx.scale(devicePixelRatio, devicePixelRatio)

    const w = window.innerWidth
    const h = window.innerHeight
    const fontSize = 14
    const cols = Math.floor(w / fontSize)
    const drops = Array(cols).fill(0).map(() => Math.floor(Math.random() * -h / fontSize))
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789<>/{}[]|&^%$#@!'

    const timeout = setTimeout(() => terminalStore.setFullscreenEffect(null), 8000)
    let frame = 0
    let animId: number

    const draw = () => {
      frame++
      ctx.fillStyle = 'rgba(9, 9, 11, 0.05)'
      ctx.fillRect(0, 0, w, h)

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        drops[i]++
        const y = drops[i] * fontSize

        if (Math.random() > 0.98) ctx.fillStyle = '#fafafa'
        else if (Math.random() > 0.9) ctx.fillStyle = '#8b5cf6'
        else ctx.fillStyle = '#06b6d4'

        ctx.font = `${fontSize}px monospace`
        ctx.fillText(char, x, y)

        if (y > h && Math.random() > 0.975) drops[i] = -Math.random() * 20
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(animId)
      ctx.clearRect(0, 0, w, h)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-50" />
}

function GlitchEffect() {
  useEffect(() => {
    const timeout = setTimeout(() => terminalStore.setFullscreenEffect(null), 3000)
    const root = document.getElementById('root')
    if (root) {
      root.style.animation = 'shake 0.15s ease-in-out 6'
      root.style.filter = 'hue-rotate(90deg) saturate(2)'
    }
    return () => {
      clearTimeout(timeout)
      if (root) {
        root.style.animation = ''
        root.style.filter = ''
      }
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-transparent to-accent-secondary/5 mix-blend-screen" />
      <div className="absolute inset-0" style={{
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(139,92,246,0.03) 2px, rgba(139,92,246,0.03) 4px)',
      }} />
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            background: `rgb(${255 * Math.random()}, ${100 * Math.random()}, ${255 * Math.random()})`,
            mixBlendMode: 'overlay' as const,
            opacity: 0.05 + Math.random() * 0.1,
            transform: `translate(${(Math.random() - 0.5) * 10}px, ${(Math.random() - 0.5) * 10}px)`,
            animation: `glitch ${0.1 + Math.random() * 0.2}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  )
}

function NeonEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    canvas.width = window.innerWidth * 2
    canvas.height = window.innerHeight * 2
    ctx.scale(2, 2)

    const w = window.innerWidth
    const h = window.innerHeight
    let frame = 0
    let animId: number
    const colors = ['#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899', '#10b981']

    const timeout = setTimeout(() => terminalStore.setFullscreenEffect(null), 6000)

    const draw = () => {
      frame++
      ctx.fillStyle = 'rgba(9, 9, 11, 0.08)'
      ctx.fillRect(0, 0, w, h)

      for (let i = 0; i < 8; i++) {
        const x = w / 2 + Math.sin(frame * 0.02 + i * 1.2) * (w * 0.3)
        const y = h / 2 + Math.cos(frame * 0.03 + i * 0.8) * (h * 0.3)
        const radius = 40 + Math.sin(frame * 0.05 + i) * 20

        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.strokeStyle = colors[i % colors.length]
        ctx.lineWidth = 2
        ctx.shadowColor = colors[i % colors.length]
        ctx.shadowBlur = 30
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(animId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-50" />
}

function BootEffect() {
  const [lines, setLines] = useState<string[]>([])
  const bootText = [
    '✦ HUMAN TERMINAL v1.0',
    '✦ Initializing core systems...',
    '✦ Loading command modules...',
    '✦ Establishing workspace...',
    '✦ Calibrating visual engine...',
    '✦ Syncing with local consciousness...',
    '✓ All systems nominal.',
  ]

  useEffect(() => {
    bootText.forEach((line, i) => {
      setTimeout(() => setLines(prev => [...prev, line]), 400 + i * 400)
    })
    const timeout = setTimeout(() => terminalStore.setFullscreenEffect(null), 400 + bootText.length * 400 + 500)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-bg flex items-center justify-center">
      <div className="text-center space-y-2">
        {lines.map((line, i) => (
          <div
            key={i}
            className={`text-sm animate-fadeIn ${line.startsWith('✓') ? 'text-success' : 'text-primary/80'}`}
          >
            {line}
          </div>
        ))}
        {lines.length === bootText.length && (
          <div className="text-accent text-xs animate-pulse mt-4">Press Esc to continue</div>
        )}
      </div>
    </div>
  )
}

function ScanEffect() {
  useEffect(() => {
    const timeout = setTimeout(() => terminalStore.setFullscreenEffect(null), 3000)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <div
        className="absolute left-0 w-full h-1"
        style={{
          background: 'linear-gradient(90deg, transparent, #8b5cf6, #06b6d4, transparent)',
          boxShadow: '0 0 20px rgba(139,92,246,0.5)',
          animation: 'scan-sweep 2.5s ease-in-out forwards',
        }}
      />
    </div>
  )
}

export function FullscreenEffect({ type }: { type: string }) {
  if (!type) return null

  switch (type) {
    case 'hack': return <CodeRainEffect />
    case 'code-rain': return <CodeRainEffect />
    case 'glitch': return <GlitchEffect />
    case 'neon': return <NeonEffect />
    case 'boot': return <BootEffect />
    case 'scan': return <ScanEffect />
    case 'fireworks':
    case 'confetti': return null // handled by particle system
    default:
      if (type === 'warp') return <WarpEffect />
      return null
  }
}

function WarpEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    canvas.width = window.innerWidth * 2
    canvas.height = window.innerHeight * 2
    ctx.scale(2, 2)

    const w = window.innerWidth
    const h = window.innerHeight
    let frame = 0
    let animId: number

    const timeout = setTimeout(() => terminalStore.setFullscreenEffect(null), 4000)

    const draw = () => {
      frame++
      ctx.fillStyle = 'rgba(9, 9, 11, 0.1)'
      ctx.fillRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2

      for (let i = 0; i < 200; i++) {
        const angle = (i / 200) * Math.PI * 2 + frame * 0.01
        const radius = 10 + (i * 3) % (w * 0.5)
        const x = cx + Math.cos(angle + radius * 0.01) * radius
        const y = cy + Math.sin(angle + radius * 0.01) * radius

        ctx.fillStyle = `hsl(${(i + frame * 2) % 360}, 70%, 60%)`
        ctx.fillRect(x, y, 2, 2)
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      clearTimeout(timeout)
      cancelAnimationFrame(animId)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-50" />
}
