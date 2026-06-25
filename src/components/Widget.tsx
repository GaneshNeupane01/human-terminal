import type { ReactNode } from 'react'
import { terminalStore } from '../store/terminalStore'
import { ClockWidget } from '../widgets/ClockWidget'
import { TimerWidget } from '../widgets/TimerWidget'
import { NoteWidget } from '../widgets/NoteWidget'
import { TodoWidget } from '../widgets/TodoWidget'
import { BreatheWidget } from '../widgets/BreatheWidget'
import { HackWidget } from '../widgets/HackWidget'
import { GlitchWidget } from '../widgets/GlitchWidget'
import { NeonWidget } from '../widgets/NeonWidget'
import { ScreensaverWidget } from '../widgets/ScreensaverWidget'
import { SnakeGame } from '../games/SnakeGame'
import { TypingTest } from '../games/TypingTest'
import { ReactionTest } from '../games/ReactionTest'

interface Props {
  widget: {
    id: string
    type: string
    title: string
    props: Record<string, unknown>
  }
}

export function Widget({ widget }: Props) {
  const content = (() => {
    switch (widget.type) {
      case 'clock': return <ClockWidget />
      case 'timer': return <TimerWidget duration={widget.props.duration as number || 60000} label={widget.props.label as string || ''} />
      case 'note': return <NoteWidget initialText={widget.props.initialText as string} />
      case 'todo': return <TodoWidget />
      case 'breathe': return <BreatheWidget />
      case 'hack': return <HackWidget />
      case 'glitch': return <GlitchWidget />
      case 'neon': return <NeonWidget />
      case 'screensaver': return <ScreensaverWidget />
      case 'snake': return <SnakeGame />
      case 'typing_test': return <TypingTest />
      case 'reaction_test': return <ReactionTest />
      default: return <div className="text-primary/60 text-xs">Unknown widget: {widget.type}</div>
    }
  })()

  if (widget.type === 'screensaver') {
    return <>{content}</>
  }

  return (
    <div
      className="bg-bg/80 backdrop-blur-sm border border-primary/10 rounded-lg overflow-hidden animate-widget-unfold"
      style={{
        animation: 'fadeIn 0.3s ease-out',
        minWidth: '220px',
        maxWidth: '320px',
      }}
    >
      <div className="flex items-center justify-between px-2 py-1.5 border-b border-primary/10 bg-primary/[0.02]">
        <span className="text-xs text-primary/50 font-medium">{widget.title}</span>
        <button
          onClick={() => terminalStore.removeWidget(widget.id)}
          className="text-[10px] text-primary/30 hover:text-warning transition-colors"
          aria-label="Close widget"
        >
          ✕
        </button>
      </div>
      <div className="px-3 py-1">{content}</div>
    </div>
  )
}
