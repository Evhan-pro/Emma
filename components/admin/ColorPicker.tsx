'use client'
import { useState, useRef, useEffect, useCallback } from 'react'

interface Props {
  value: string
  onChange: (hex: string) => void
  label: string
}

function hexToHsl(hex: string): [number, number, number] {
  const r = parseInt(hex.slice(1, 3), 16) / 255
  const g = parseInt(hex.slice(3, 5), 16) / 255
  const b = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)]
}

function hslToHex(h: number, s: number, l: number): string {
  s /= 100; l /= 100
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => {
    const k = (n + h / 30) % 12
    const c = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * c).toString(16).padStart(2, '0')
  }
  return `#${f(0)}${f(8)}${f(4)}`
}

export function ColorPicker({ value, onChange, label }: Props) {
  const [open, setOpen] = useState(false)
  const [hsl, setHsl] = useState<[number, number, number]>([0, 0, 0])
  const [hexInput, setHexInput] = useState(value)
  const wheelRef = useRef<HTMLCanvasElement>(null)
  const slRef = useRef<HTMLCanvasElement>(null)
  const popRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (/^#[0-9a-f]{6}$/i.test(value)) {
      setHsl(hexToHsl(value))
      setHexInput(value)
    }
  }, [value])

  // Close on outside click
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  // Draw hue wheel
  useEffect(() => {
    if (!open) return
    const canvas = wheelRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const size = canvas.width
    const cx = size / 2, cy = size / 2, r = size / 2 - 4

    ctx.clearRect(0, 0, size, size)
    for (let deg = 0; deg < 360; deg++) {
      const rad = (deg - 90) * Math.PI / 180
      const grad = ctx.createLinearGradient(
        cx + Math.cos(rad) * (r - 16), cy + Math.sin(rad) * (r - 16),
        cx + Math.cos(rad) * r, cy + Math.sin(rad) * r
      )
      grad.addColorStop(0, `hsla(${deg}, 100%, 50%, 0)`)
      grad.addColorStop(1, `hsl(${deg}, 100%, 50%)`)
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, (deg - 91) * Math.PI / 180, (deg - 89) * Math.PI / 180)
      ctx.closePath()
      ctx.fillStyle = `hsl(${deg}, 100%, 50%)`
      ctx.fill()
    }
    // White center
    const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, r - 16)
    grd.addColorStop(0, 'rgba(255,255,255,1)')
    grd.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.beginPath(); ctx.arc(cx, cy, r - 16, 0, Math.PI * 2)
    ctx.fillStyle = grd; ctx.fill()
  }, [open])

  // Draw SL gradient square
  useEffect(() => {
    if (!open) return
    const canvas = slRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const w = canvas.width, h = canvas.height
    ctx.clearRect(0, 0, w, h)
    const gradH = ctx.createLinearGradient(0, 0, w, 0)
    gradH.addColorStop(0, '#fff')
    gradH.addColorStop(1, `hsl(${hsl[0]}, 100%, 50%)`)
    ctx.fillStyle = gradH; ctx.fillRect(0, 0, w, h)
    const gradV = ctx.createLinearGradient(0, 0, 0, h)
    gradV.addColorStop(0, 'transparent')
    gradV.addColorStop(1, '#000')
    ctx.fillStyle = gradV; ctx.fillRect(0, 0, w, h)
  }, [open, hsl[0]])

  const pickHue = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = wheelRef.current!
    const rect = canvas.getBoundingClientRect()
    const cx = canvas.width / 2, cy = canvas.height / 2
    const x = (e.clientX - rect.left) * (canvas.width / rect.width) - cx
    const y = (e.clientY - rect.top) * (canvas.height / rect.height) - cy
    const angle = Math.atan2(y, x) * 180 / Math.PI + 90
    const h = ((angle % 360) + 360) % 360
    const newHsl: [number, number, number] = [Math.round(h), hsl[1], hsl[2]]
    setHsl(newHsl)
    const hex = hslToHex(...newHsl)
    setHexInput(hex)
    onChange(hex)
  }

  const pickSL = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = slRef.current!
    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const s = Math.round(x * 100)
    const l = Math.round((1 - y) * 50 + (1 - x) * y * 50)
    const newHsl: [number, number, number] = [hsl[0], Math.max(0, Math.min(100, s)), Math.max(0, Math.min(100, l))]
    setHsl(newHsl)
    const hex = hslToHex(...newHsl)
    setHexInput(hex)
    onChange(hex)
  }

  const handleHexInput = (v: string) => {
    setHexInput(v)
    if (/^#[0-9a-f]{6}$/i.test(v)) {
      setHsl(hexToHsl(v))
      onChange(v)
    }
  }

  return (
    <div style={{ position: 'relative' }}>
      <label style={{ display: 'block', fontFamily: 'sans-serif', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A7A6E', marginBottom: '6px' }}>
        {label}
      </label>
      <div
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          padding: '8px 12px', background: '#F5F0E8',
          border: '1px solid rgba(61,43,31,0.15)', borderRadius: '8px',
          cursor: 'pointer', userSelect: 'none',
        }}
      >
        <div style={{ width: '20px', height: '20px', borderRadius: '4px', background: value, border: '1px solid rgba(0,0,0,0.1)', flexShrink: 0 }} />
        <span style={{ fontFamily: 'monospace', fontSize: '13px', color: '#3D2B1F' }}>{value}</span>
      </div>

      {open && (
        <div
          ref={popRef}
          style={{
            position: 'absolute', top: '100%', left: 0, zIndex: 1000,
            marginTop: '8px', background: '#FEFCF8',
            border: '1px solid rgba(61,43,31,0.12)', borderRadius: '12px',
            padding: '16px', boxShadow: '0 8px 32px rgba(61,43,31,0.15)',
            width: '240px',
          }}
        >
          {/* Hue wheel */}
          <canvas
            ref={wheelRef}
            width={200} height={200}
            onClick={pickHue}
            style={{ display: 'block', margin: '0 auto 12px', cursor: 'crosshair', borderRadius: '50%' }}
          />

          {/* SL square */}
          <canvas
            ref={slRef}
            width={208} height={100}
            onClick={pickSL}
            style={{ display: 'block', borderRadius: '6px', cursor: 'crosshair', marginBottom: '12px', width: '100%' }}
          />

          {/* Sliders HSL */}
          {(['H', 'S', 'L'] as const).map((ch, i) => (
            <div key={ch} style={{ marginBottom: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                <span style={{ fontFamily: 'sans-serif', fontSize: '10px', color: '#8A7A6E' }}>{['Teinte', 'Saturation', 'Luminosité'][i]}</span>
                <span style={{ fontFamily: 'monospace', fontSize: '10px', color: '#3D2B1F' }}>{hsl[i]}{i > 0 ? '%' : '°'}</span>
              </div>
              <input
                type="range"
                min={0} max={i === 0 ? 360 : 100}
                value={hsl[i]}
                onChange={e => {
                  const newHsl: [number, number, number] = [...hsl] as [number, number, number]
                  newHsl[i] = parseInt(e.target.value)
                  setHsl(newHsl)
                  const hex = hslToHex(...newHsl)
                  setHexInput(hex)
                  onChange(hex)
                }}
                style={{ width: '100%', accentColor: value }}
              />
            </div>
          ))}

          {/* Hex input */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '8px' }}>
            <div style={{ width: '24px', height: '24px', borderRadius: '4px', background: value, border: '1px solid rgba(0,0,0,0.1)', flexShrink: 0 }} />
            <input
              value={hexInput}
              onChange={e => handleHexInput(e.target.value)}
              style={{ flex: 1, padding: '6px 10px', background: '#F5F0E8', border: '1px solid rgba(61,43,31,0.15)', borderRadius: '6px', fontFamily: 'monospace', fontSize: '13px', color: '#3D2B1F', outline: 'none' }}
              placeholder="#C4531A"
            />
          </div>
        </div>
      )}
    </div>
  )
}
