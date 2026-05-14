'use client'
import { useEffect, useRef } from 'react'

export function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = 0, my = 0
    let rx = 0, ry = 0
    let raf: number

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      dot.style.left = `${mx}px`
      dot.style.top  = `${my}px`
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const animate = () => {
      rx = lerp(rx, mx, 0.12)
      ry = lerp(ry, my, 0.12)
      ring.style.left = `${rx}px`
      ring.style.top  = `${ry}px`
      raf = requestAnimationFrame(animate)
    }

    const addHover = () => {
      dot.classList.add('scale-[6]', 'bg-terra/20')
      dot.classList.remove('bg-terra')
      ring.classList.add('opacity-0')
    }
    const removeHover = () => {
      dot.classList.remove('scale-[6]', 'bg-terra/20')
      dot.classList.add('bg-terra')
      ring.classList.remove('opacity-0')
    }

    const attachHover = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', addHover)
        el.addEventListener('mouseleave', removeHover)
      })
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    raf = requestAnimationFrame(animate)
    attachHover()

    // Re-attach on DOM changes
    const observer = new MutationObserver(attachHover)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed z-[9999] w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-terra transition-transform duration-200"
        style={{ willChange: 'left, top, transform' }}
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed z-[9998] w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-terra/60 transition-opacity duration-300"
        style={{ willChange: 'left, top' }}
      />
    </>
  )
}
