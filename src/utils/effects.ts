export function triggerParticles(count = 30) {
  const container = document.getElementById('effect-layer')
  if (!container) return

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div')
    el.className = 'particle'
    const size = Math.random() * 6 + 2
    el.style.cssText = `
      position: fixed;
      width: ${size}px;
      height: ${size}px;
      background: ${['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#fafafa'][Math.floor(Math.random() * 5)]};
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      left: ${Math.random() * 100}vw;
      top: ${Math.random() * 100}vh;
      animation: particle-float ${1 + Math.random() * 2}s ease-out forwards;
      opacity: 0;
    `
    container.appendChild(el)
    setTimeout(() => el.remove(), 3000)
  }

  const style = document.createElement('style')
  style.id = 'particle-anim-style'
  style.textContent = `
    @keyframes particle-float {
      0% { opacity: 1; transform: translateY(0) scale(0); }
      50% { opacity: 0.8; transform: translateY(-100px) scale(1.2); }
      100% { opacity: 0; transform: translateY(-200px) scale(0); }
    }
  `
  if (!document.getElementById('particle-anim-style')) {
    document.head.appendChild(style)
  }
}

export function triggerConfetti() {
  const container = document.getElementById('effect-layer')
  if (!container) return

  const colors = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ec4899', '#f43f5e', '#fafafa']

  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div')
    const size = Math.random() * 8 + 4
    const color = colors[Math.floor(Math.random() * colors.length)]

    el.style.cssText = `
      position: fixed;
      width: ${size}px;
      height: ${size * 0.6}px;
      background: ${color};
      left: ${Math.random() * 100}vw;
      top: -20px;
      border-radius: 2px;
      pointer-events: none;
      z-index: 9999;
      animation: confetti-fall ${2 + Math.random() * 2}s linear forwards;
      transform: rotate(${Math.random() * 360}deg);
      opacity: 0.9;
    `
    container.appendChild(el)
    setTimeout(() => el.remove(), 5000)
  }

  if (!document.getElementById('confetti-anim-style')) {
    const style = document.createElement('style')
    style.id = 'confetti-anim-style'
    style.textContent = `
      @keyframes confetti-fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
      }
    `
    document.head.appendChild(style)
  }
}

export function triggerShake(intensity = 3) {
  const root = document.getElementById('root')
  if (!root) return
  root.style.animation = 'none'
  void root.offsetHeight
  root.style.animation = `shake ${0.3 + intensity * 0.1}s ease-in-out`
  root.style.animation = `glitch 0.3s ease-in-out 3`
  setTimeout(() => { root.style.animation = '' }, 1000)
}

export function triggerFlash(duration = 300) {
  const el = document.createElement('div')
  el.style.cssText = `
    position: fixed;
    inset: 0;
    background: white;
    z-index: 9998;
    pointer-events: none;
    animation: flash-fade ${duration}ms ease-out forwards;
  `
  document.body.appendChild(el)
  if (!document.getElementById('flash-anim-style')) {
    const style = document.createElement('style')
    style.id = 'flash-anim-style'
    style.textContent = `
      @keyframes flash-fade {
        0% { opacity: 0.8; }
        100% { opacity: 0; }
      }
    `
    document.head.appendChild(style)
  }
  setTimeout(() => el.remove(), duration)
}

export function playScanAnimation() {
  const el = document.createElement('div')
  el.style.cssText = `
    position: fixed;
    left: 0;
    width: 100%;
    height: 4px;
    background: linear-gradient(90deg, transparent, #8b5cf6, #06b6d4, transparent);
    z-index: 9997;
    pointer-events: none;
    animation: scan-sweep 2s ease-in-out forwards;
  `
  document.body.appendChild(el)
  if (!document.getElementById('scan-anim-style')) {
    const style = document.createElement('style')
    style.id = 'scan-anim-style'
    style.textContent = `
      @keyframes scan-sweep {
        0% { top: -10px; opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { top: 100vh; opacity: 0; }
      }
    `
    document.head.appendChild(style)
  }
  setTimeout(() => el.remove(), 2500)
}
