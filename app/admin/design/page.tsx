'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import { ColorPicker } from '@/components/admin/ColorPicker'
import { PAGE_SETTINGS, SETTING_LABELS } from '@/lib/pageSettings'

type Settings = Record<string, string>

const PAGES = [
  { path: '/',         label: 'Accueil' },
  { path: '/projets',  label: 'Projets' },
  { path: '/focus',    label: 'Focus' },
  { path: '/a-propos', label: 'À propos' },
]

const inputStyle = {
  width: '100%',
  padding: '8px 12px',
  background: '#F5F0E8',
  border: '1px solid rgba(61,43,31,0.15)',
  borderRadius: '7px',
  fontFamily: 'sans-serif',
  fontSize: '13px',
  color: '#3D2B1F',
  outline: 'none',
  boxSizing: 'border-box' as const,
}

const labelStyle = {
  display: 'block' as const,
  fontFamily: 'sans-serif',
  fontSize: '11px',
  letterSpacing: '0.1em',
  textTransform: 'uppercase' as const,
  color: '#8A7A6E',
  marginBottom: '6px',
}

// Range config per key
const RANGE_CONFIG: Record<string, { min: number; max: number; step: number; unit: string }> = {
  font_size_hero:    { min: 4,   max: 20,  step: 0.5,  unit: 'vw' },
  font_size_h1:      { min: 24,  max: 120, step: 1,    unit: 'px' },
  font_size_h2:      { min: 18,  max: 80,  step: 1,    unit: 'px' },
  font_size_h3:      { min: 14,  max: 56,  step: 1,    unit: 'px' },
  font_size_body:    { min: 10,  max: 24,  step: 0.5,  unit: 'px' },
  font_size_small:   { min: 8,   max: 18,  step: 0.5,  unit: 'px' },
  font_weight_title: { min: 100, max: 900, step: 100,  unit: '' },
  letter_spacing:    { min: -5,  max: 5,   step: 0.01, unit: 'em' },
  line_height_body:  { min: 1,   max: 3,   step: 0.05, unit: '' },
  spacing_section:   { min: 0,   max: 160, step: 4,    unit: 'px' },
  spacing_nav_h:     { min: 40,  max: 100, step: 2,    unit: 'px' },
  border_radius:     { min: 0,   max: 32,  step: 1,    unit: 'px' },
}

export default function AdminDesignPage() {
  const [settings, setSettings] = useState<Settings>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [activePage, setActivePage] = useState('/')
  const [iframeReady, setIframeReady] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Load settings from DB
  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(({ map }) => {
        setSettings(map)
        setLoading(false)
      })
  }, [])

  // Listen for pathname changes from iframe via postMessage
  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data?.type === 'PATHNAME_CHANGE') {
        const path = e.data.pathname as string
        // Match to known pages
        const matched = PAGES.find(p => p.path === path || (p.path !== '/' && path.startsWith(p.path)))
        if (matched) setActivePage(matched.path)
      }
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [])

  // Auto-save with 600ms debounce + iframe refresh
  const update = useCallback((key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))

    if (saveTimer.current) clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(async () => {
      setSaving(true)
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [key]: value }),
      })
      setSaving(false)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
      // Refresh iframe
      if (iframeRef.current) {
        const current = iframeRef.current.src
        iframeRef.current.src = ''
        setTimeout(() => { if (iframeRef.current) iframeRef.current.src = current }, 50)
      }
    }, 600)
  }, [])

  const get = (key: string) => settings[key] ?? ''

  // Get settings for current page, grouped by category
  const pageKeys = PAGE_SETTINGS[activePage] ?? []
  const grouped = pageKeys.reduce<Record<string, string[]>>((acc, key) => {
    const meta = SETTING_LABELS[key]
    if (!meta) return acc
    const cat = meta.category
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(key)
    return acc
  }, {})

  const navigateIframe = (path: string) => {
    setActivePage(path)
    if (iframeRef.current) {
      iframeRef.current.src = `http://localhost:3000${path}`
    }
  }

  const refreshIframe = () => {
    if (iframeRef.current) {
      const src = iframeRef.current.src
      iframeRef.current.src = ''
      setTimeout(() => { if (iframeRef.current) iframeRef.current.src = src }, 50)
    }
  }

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '80vh' }}>
      <p style={{ fontFamily: 'sans-serif', color: '#8A7A6E' }}>Chargement…</p>
    </div>
  )

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      overflow: 'hidden',
      margin: '-40px',
      background: '#EDE6D6',
    }}>

      {/* ─── Sidebar ─────────────────────────────────────────────── */}
      <div style={{
        width: '360px',
        flexShrink: 0,
        background: '#FEFCF8',
        borderRight: '1px solid rgba(61,43,31,0.08)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid rgba(61,43,31,0.08)', flexShrink: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontFamily: 'sans-serif', fontWeight: 800, fontSize: '17px', color: '#3D2B1F', margin: 0 }}>
              Design
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {saving && (
                <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E' }}>
                  Sauvegarde…
                </span>
              )}
              {saved && (
                <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#4A6741' }}>
                  ✓ Sauvegardé
                </span>
              )}
            </div>
          </div>

          {/* Page indicator */}
          <div style={{
            marginTop: '12px',
            padding: '8px 12px',
            background: '#F5F0E8',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C4531A', flexShrink: 0 }} />
            <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              Page active :
            </span>
            <span style={{ fontFamily: 'sans-serif', fontSize: '12px', fontWeight: 700, color: '#3D2B1F' }}>
              {PAGES.find(p => p.path === activePage)?.label ?? 'Accueil'}
            </span>
          </div>
        </div>

        {/* Settings scroll */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>
          {Object.keys(grouped).length === 0 ? (
            <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#8A7A6E', textAlign: 'center', marginTop: '40px' }}>
              Naviguez vers une page<br />pour voir ses réglages.
            </p>
          ) : (
            Object.entries(grouped).map(([category, keys]) => (
              <div key={category} style={{ marginBottom: '24px' }}>
                {/* Category title */}
                <p style={{
                  fontFamily: 'sans-serif',
                  fontSize: '10px',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#C4531A',
                  fontWeight: 600,
                  margin: '0 0 12px',
                  paddingBottom: '8px',
                  borderBottom: '1px solid rgba(61,43,31,0.06)',
                }}>
                  {category}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {keys.map(key => {
                    const meta = SETTING_LABELS[key]
                    if (!meta) return null
                    const val = get(key)

                    // Color picker
                    if (meta.type === 'color') {
                      return (
                        <ColorPicker
                          key={key}
                          label={meta.label}
                          value={val || '#000000'}
                          onChange={v => update(key, v)}
                        />
                      )
                    }

                    // Range slider
                    if (meta.type === 'range') {
                      const cfg = RANGE_CONFIG[key] ?? { min: 0, max: 100, step: 1, unit: '' }
                      return (
                        <div key={key}>
                          <label style={labelStyle}>{meta.label}</label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <input
                              type="range"
                              min={cfg.min} max={cfg.max} step={cfg.step}
                              value={parseFloat(val) || 0}
                              onChange={e => update(key, e.target.value)}
                              style={{ flex: 1, accentColor: '#C4531A' }}
                            />
                            <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
                              <input
                                type="number"
                                min={cfg.min} max={cfg.max} step={cfg.step}
                                value={val}
                                onChange={e => update(key, e.target.value)}
                                style={{ ...inputStyle, width: '60px', textAlign: 'center', padding: '5px 6px' }}
                              />
                              {cfg.unit && (
                                <span style={{ fontFamily: 'sans-serif', fontSize: '10px', color: '#8A7A6E' }}>
                                  {cfg.unit}
                                </span>
                              )}
                            </div>
                          </div>
                          {/* Mini preview for font sizes */}
                          {key.startsWith('font_size') && (
                            <div style={{ marginTop: '6px', padding: '8px 10px', background: '#F5F0E8', borderRadius: '6px', overflow: 'hidden' }}>
                              <span style={{
                                fontFamily: 'sans-serif',
                                fontSize: key === 'font_size_hero' ? `${val}vw` : `${val}px`,
                                color: '#3D2B1F',
                                fontWeight: key === 'font_size_hero' ? 800 : 400,
                                lineHeight: 1.1,
                                display: 'block',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                              }}>
                                Léa Moreau
                              </span>
                            </div>
                          )}
                        </div>
                      )
                    }

                    // Textarea
                    if (meta.type === 'textarea') {
                      return (
                        <div key={key}>
                          <label style={labelStyle}>{meta.label}</label>
                          <textarea
                            rows={3}
                            value={val}
                            onChange={e => update(key, e.target.value)}
                            style={{ ...inputStyle, resize: 'vertical' }}
                          />
                        </div>
                      )
                    }

                    // Text input (default)
                    return (
                      <div key={key}>
                        <label style={labelStyle}>{meta.label}</label>
                        <input
                          style={inputStyle}
                          value={val}
                          onChange={e => update(key, e.target.value)}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* ─── Preview ─────────────────────────────────────────────── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

        {/* Browser bar */}
        <div style={{
          background: '#2B1A12',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexShrink: 0,
        }}>
          {/* Traffic lights */}
          <div style={{ display: 'flex', gap: '5px' }}>
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#7A2430' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#C8941A' }} />
            <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#4A6741' }} />
          </div>

          {/* Page tabs */}
          <div style={{ display: 'flex', gap: '3px', flex: 1 }}>
            {PAGES.map(({ path, label }) => (
              <button
                key={path}
                onClick={() => navigateIframe(path)}
                style={{
                  padding: '5px 14px',
                  background: activePage === path ? 'rgba(196,83,26,0.25)' : 'rgba(245,240,232,0.06)',
                  border: activePage === path ? '1px solid rgba(196,83,26,0.4)' : '1px solid transparent',
                  borderRadius: '5px',
                  fontFamily: 'sans-serif',
                  fontSize: '11px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: activePage === path ? '#E07A52' : 'rgba(245,240,232,0.4)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {/* URL + refresh */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontFamily: 'monospace', fontSize: '10px', color: 'rgba(245,240,232,0.3)' }}>
              localhost:3000{activePage}
            </span>
            <button
              onClick={refreshIframe}
              style={{
                background: 'rgba(245,240,232,0.08)',
                border: 'none', borderRadius: '4px',
                padding: '4px 8px',
                fontFamily: 'sans-serif', fontSize: '12px',
                color: 'rgba(245,240,232,0.4)',
                cursor: 'pointer',
              }}
              title="Rafraîchir"
            >
              ↺
            </button>
          </div>
        </div>

        {/* Iframe */}
        <iframe
          ref={iframeRef}
          src="http://localhost:3000"
          style={{ flex: 1, border: 'none', background: '#F5F0E8' }}
          title="Prévisualisation"
          onLoad={() => setIframeReady(true)}
        />
      </div>
    </div>
  )
}
