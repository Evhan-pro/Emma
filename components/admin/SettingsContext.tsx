'use client'
import { createContext, useContext, useEffect, useState, useCallback } from 'react'

type Settings = Record<string, string>

const SettingsContext = createContext<{
  settings: Settings
  update: (key: string, value: string) => void
  save: (keys?: string[]) => Promise<void>
  saving: boolean
  saved: boolean
}>({
  settings: {},
  update: () => {},
  save: async () => {},
  saving: false,
  saved: false,
})

export function SettingsProvider({
  children,
  initial,
}: {
  children: React.ReactNode
  initial: Settings
}) {
  const [settings, setSettings] = useState<Settings>(initial)
  const [dirty, setDirty] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // Inject CSS variables whenever settings change
  useEffect(() => {
    const root = document.documentElement.style
    const map: Record<string, string> = {
      color_terra:      '--terra',
      color_coral:      '--coral',
      color_bordeaux:   '--bordeaux',
      color_ocre:       '--ocre',
      color_ambre:      '--ambre',
      color_ivory:      '--ivory',
      color_ivory_dark: '--ivory-dark',
      color_blanc:      '--blanc',
      color_brun:       '--brun',
      color_brun_light: '--brun-light',
      color_gris_chaud: '--gris-chaud',
    }
    Object.entries(map).forEach(([key, cssVar]) => {
      if (settings[key]) root.setProperty(cssVar, settings[key])
    })
  }, [settings])

  const update = useCallback((key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setDirty(prev => ({ ...prev, [key]: value }))
  }, [])

  const save = useCallback(async (keys?: string[]) => {
    setSaving(true)
    const payload = keys
      ? Object.fromEntries(keys.map(k => [k, settings[k]]))
      : dirty

    if (Object.keys(payload).length === 0) { setSaving(false); return }

    await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    setDirty({})
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }, [settings, dirty])

  return (
    <SettingsContext.Provider value={{ settings, update, save, saving, saved }}>
      {children}
    </SettingsContext.Provider>
  )
}

export const useSettings = () => useContext(SettingsContext)
