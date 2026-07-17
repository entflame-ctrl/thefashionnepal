import { useEffect, useRef } from 'react'

// Gold dot + soft glow that trails the pointer (hidden on touch devices)
export default function Cursor() {
  const dotRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return

    let raf
    let mouse = { x: -100, y: -100 }
    let glow = { x: -100, y: -100 }

    const onMove = (e) => {
      mouse = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x - 3}px, ${mouse.y - 3}px)`
      }
    }

    const loop = () => {
      glow.x += (mouse.x - glow.x) * 0.08
      glow.y += (mouse.y - glow.y) * 0.08
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${glow.x - 110}px, ${glow.y - 110}px)`
      }
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  )
}
