import { useState, useEffect, useRef, useCallback } from 'react'

const SIZE = 20
const INITIAL_SNAKE = [{ x: 10, y: 10 }]
const INITIAL_DIR = { x: 1, y: 0 }

type Direction = { x: number; y: number }
type Point = { x: number; y: number }

function randomFood(snake: Point[]): Point {
  let p: Point
  do {
    p = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) }
  } while (snake.some(s => s.x === p.x && s.y === p.y))
  return p
}

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE)
  const [food, setFood] = useState<Point>({ x: 15, y: 15 })
  const [dir, setDir] = useState<Direction>(INITIAL_DIR)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [started, setStarted] = useState(false)
  const dirRef = useRef(dir)
  const gameRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  useEffect(() => {
    dirRef.current = dir
  }, [dir])

  const reset = useCallback(() => {
    setSnake(INITIAL_SNAKE)
    setFood(randomFood(INITIAL_SNAKE))
    setDir(INITIAL_DIR)
    setGameOver(false)
    setScore(0)
    setStarted(false)
  }, [])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const d = dirRef.current
      switch (e.key) {
        case 'ArrowUp': if (d.y !== 1) { setDir({ x: 0, y: -1 }); setStarted(true) }; break
        case 'ArrowDown': if (d.y !== -1) { setDir({ x: 0, y: 1 }); setStarted(true) }; break
        case 'ArrowLeft': if (d.x !== 1) { setDir({ x: -1, y: 0 }); setStarted(true) }; break
        case 'ArrowRight': if (d.x !== -1) { setDir({ x: 1, y: 0 }); setStarted(true) }; break
        case 'r': reset(); break
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [reset])

  useEffect(() => {
    if (!started) return

    gameRef.current = setInterval(() => {
      setSnake(prev => {
        const head = { x: prev[0].x + dirRef.current.x, y: prev[0].y + dirRef.current.y }

        if (head.x < 0 || head.x >= SIZE || head.y < 0 || head.y >= SIZE) {
          setGameOver(true)
          return prev
        }

        if (prev.some(s => s.x === head.x && s.y === head.y)) {
          setGameOver(true)
          return prev
        }

        const ate = head.x === food.x && head.y === food.y

        if (ate) {
          setScore(s => s + 1)
          setFood(randomFood([head, ...prev]))
        }

        return ate ? [head, ...prev] : [head, ...prev.slice(0, -1)]
      })
    }, 150)

    return () => clearInterval(gameRef.current)
  }, [started, food])

  return (
    <div className="flex flex-col items-center py-2">
      <div className="flex items-center justify-between w-full mb-1">
        <span className="text-xs text-primary/40">Score: <span className="text-accent font-bold">{score}</span></span>
        <button onClick={reset} className="text-[10px] text-primary/30 hover:text-primary/60 transition-colors">↻ Reset</button>
      </div>
      <div className="grid gap-0" style={{ gridTemplateColumns: `repeat(${SIZE}, 12px)` }}>
        {Array.from({ length: SIZE * SIZE }, (_, i) => {
          const x = i % SIZE
          const y = Math.floor(i / SIZE)
          const isSnake = snake.some(s => s.x === x && s.y === y)
          const isHead = snake[0]?.x === x && snake[0]?.y === y
          const isFood = food.x === x && food.y === y

          return (
            <div
              key={i}
              className={`${isHead ? 'bg-accent' : isSnake ? 'bg-accent/60' : ''} ${isFood ? 'bg-warning' : ''} ${!isSnake && !isFood ? 'bg-primary/[0.03]' : ''}`}
              style={{ width: 12, height: 12, borderRadius: isHead ? '3px' : '1px' }}
            />
          )
        })}
      </div>
      {gameOver && (
        <div className="mt-2 text-center">
          <div className="text-warning text-xs font-bold">Game Over!</div>
          <div className="text-[10px] text-primary/40 mt-1">Press <span className="text-accent">R</span> to restart</div>
        </div>
      )}
      {!started && !gameOver && (
        <div className="text-[10px] text-primary/40 mt-1">Press arrow keys to start</div>
      )}
    </div>
  )
}
