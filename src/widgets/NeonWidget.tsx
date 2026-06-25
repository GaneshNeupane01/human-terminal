import { useEffect, useRef } from 'react'

export function NeonWidget() {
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
    let frame = 0
    let animId: number

    const colors = ['#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899', '#10b981']

    const draw = () => {
      frame++
      ctx.fillStyle = 'rgba(9, 9, 11, 0.1)'
      ctx.fillRect(0, 0, w, h)

      for (let i = 0; i < 5; i++) {
        const x = w / 2 + Math.sin(frame * 0.02 + i * 1.2) * 80
        const y = h / 2 + Math.cos(frame * 0.03 + i * 0.8) * 60
        const radius = 30 + Math.sin(frame * 0.05 + i) * 15

        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.strokeStyle = colors[i]
        ctx.lineWidth = 2
        ctx.shadowColor = colors[i]
        ctx.shadowBlur = 20
        ctx.stroke()
        ctx.shadowBlur = 0
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-40 rounded-lg"
      style={{ background: 'rgba(9, 9, 11, 0.8)' }}
    />
  )
}
