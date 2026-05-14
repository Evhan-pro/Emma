'use client'
import { useState } from 'react'
import type { AboutContent } from '@/types'

const DEFAULT: AboutContent = {
  bio: '',
  years_experience: 0,
  projects_count: 0,
  elearning_count: 0,
  skills: [],
  tools: [],
  experiences: [],
  formations: [],
}

export function AdminAboutForm({ initialData }: { initialData: AboutContent | null }) {
  const [form, setForm] = useState<AboutContent>(initialData ?? DEFAULT)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)

  const set = (k: keyof AboutContent, v: unknown) =>
    setForm((f) => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    await fetch('/api/about', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setSaving(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-7">
      <div>
        <label className="admin-label">Biographie</label>
        <textarea
          className="form-input w-full"
          rows={6}
          value={form.bio}
          onChange={(e) => set('bio', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-3 gap-5">
        {[
          { key: 'years_experience' as const, label: "Années d'expérience" },
          { key: 'projects_count'   as const, label: 'Projets graphiques' },
          { key: 'elearning_count'  as const, label: 'Modules e-learning' },
        ].map(({ key, label }) => (
          <div key={key}>
            <label className="admin-label">{label}</label>
            <input
              type="number"
              className="form-input w-full"
              value={form[key] as number}
              onChange={(e) => set(key, parseInt(e.target.value))}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="admin-label">Compétences (une par ligne)</label>
        <textarea
          className="form-input w-full"
          rows={5}
          value={form.skills.join('\n')}
          onChange={(e) => set('skills', e.target.value.split('\n').filter(Boolean))}
        />
      </div>

      <div>
        <label className="admin-label">Outils (un par ligne)</label>
        <textarea
          className="form-input w-full"
          rows={5}
          value={form.tools.join('\n')}
          onChange={(e) => set('tools', e.target.value.split('\n').filter(Boolean))}
        />
      </div>

      <div className="flex gap-4 items-center">
        <button
          type="submit"
          disabled={saving}
          className="bg-terra text-ivory px-8 py-3 rounded-lg font-syne font-bold text-[12px] tracking-[0.08em] uppercase hover:bg-bordeaux transition-colors disabled:opacity-50"
        >
          {saving ? 'Enregistrement…' : 'Sauvegarder'}
        </button>
        {success && (
          <span className="font-dm text-[13px] text-[#4A6741]">✓ Sauvegardé</span>
        )}
      </div>
    </form>
  )
}
