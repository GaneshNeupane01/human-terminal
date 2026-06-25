import { useEffect, useRef } from 'react'

export function HackWidget() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')!
    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2)

    const w = canvas.offsetWidth
    const h = canvas.offsetHeight

    const fontSize = 14
    const columns = Math.floor(w / fontSize)
    const drops: number[] = Array(columns).fill(0).map(() => Math.floor(Math.random() * h / fontSize))

    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789<>/{}[]|&^%$#@!'

    let frame = 0

    const draw = () => {
      frame++
      ctx.fillStyle = 'rgba(9, 9, 11, 0.05)'
      ctx.fillRect(0, 0, w, h)

      ctx.font = `${fontSize}px monospace`

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)]
        const x = i * fontSize
        const y = drops[i] * fontSize

        const brightness = Math.random()
        if (brightness > 0.98) {
          ctx.fillStyle = '#fafafa'
        } else if (brightness > 0.9) {
          ctx.fillStyle = '#8b5cf6'
        } else {
          ctx.fillStyle = '#06b6d4'
        }

        ctx.fillText(char, x, y)

        if (y > h && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }

      if (frame < 300) {
        requestAnimationFrame(draw)
      }
    }

    draw()

    return () => {
      ctx.clearRect(0, 0, w, h)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-48 rounded-lg"
      style={{ background: 'rgba(9, 9, 11, 0.8)' }}
    />
  )
}
