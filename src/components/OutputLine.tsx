import type { OutputLine as OutputLineType } from '../store/terminalStore'

interface Props {
  line: OutputLineType
}

export function OutputLine({ line }: Props) {
  const baseClass = 'text-sm leading-relaxed animate-fadeIn'

  if (line.type === 'command') {
    return (
      <div className="flex items-start gap-2 py-0.5">
        <span className="text-accent text-xs font-bold mt-0.5 select-none">{'>'}</span>
        <span className="text-primary/90 text-sm">{line.content}</span>
      </div>
    )
  }

  if (line.type === 'error') {
    return (
      <div className="py-0.5">
        <div className={`${baseClass} text-warning`}>{line.content}</div>
      </div>
    )
  }

  if (line.type === 'system') {
    return (
      <div className="py-0.5">
        <div className={`${baseClass} text-accent-secondary text-xs`}>{line.content}</div>
      </div>
    )
  }

  if (line.type === 'cinematic') {
    return (
      <div className="py-0.5">
        <div className={`${baseClass} text-accent`}>{line.content}</div>
      </div>
    )
  }

  return (
    <div className="py-0.5">
      <div className={`${baseClass} text-primary`}>{line.content}</div>
    </div>
  )
}
