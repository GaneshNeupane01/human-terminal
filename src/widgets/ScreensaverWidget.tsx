import { useEffect, useRef } from 'react'

export function ScreensaverWidget() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')!
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const circles: { x: number; y: number; r: number; dx: number; dy: number; color: string }[] = []

    for (let i = 0; i < 10; i++) {
      circles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 20 + Math.random() * 40,
        dx: (Math.random() - 0.5) * 4,
        dy: (Math.random() - 0.5) * 4,
        color: ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'][Math.floor(Math.random() * 5)],
      })
    }

    let animId: number

    const draw = () => {
      ctx.fillStyle = 'rgba(9, 9, 11, 0.03)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      circles.forEach(c => {
        c.x += c.dx
        c.y += c.dy

        if (c.x < 0 || c.x > canvas.width) c.dx *= -1
        if (c.y < 0 || c.y > canvas.height) c.dy *= -1

        ctx.beginPath()
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2)
        ctx.fillStyle = c.color + '15'
        ctx.fill()
        ctx.strokeStyle = c.color + '40'
        ctx.lineWidth = 1
        ctx.stroke()
      })

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50"
      style={{ background: '#09090b' }}
    />
  )
}
