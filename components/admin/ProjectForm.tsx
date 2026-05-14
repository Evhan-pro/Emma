'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Project, Category } from '@/types'
import { CATEGORIES } from '@/types'
import { ImageUploader } from '@/components/admin/ImageUploader'

interface Props {
  project?: Partial<Project>
  mode: 'create' | 'edit'
}

const fieldStyle = {
  width: '100%',
  padding: '10px 14px',
  background: '#F5F0E8',
  border: '1px solid rgba(61,43,31,0.15)',
  borderRadius: '8px',
  fontFamily: 'sans-serif',
  fontSize: '14px',
  color: '#3D2B1F',
  outline: 'none',
  boxSizing: 'border-box' as const,
}

const labelStyle = {
  display: 'block',
  fontFamily: 'sans-serif',
  fontSize: '11px',
  letterSpacing: '0.1em',
  textTransform: 'uppercase' as const,
  color: '#8A7A6E',
  marginBottom: '8px',
}

const cardStyle = {
  background: '#FEFCF8',
  border: '1px solid rgba(61,43,31,0.08)',
  borderRadius: '12px',
  padding: '28px',
  marginBottom: '16px',
}

export function ProjectForm({ project, mode }: Props) {
  const router = useRouter()
  const [form, setForm] = useState({
    title:       project?.title       ?? '',
    slug:        project?.slug        ?? '',
    category:    project?.category    ?? 'identite' as Category,
    client:      project?.client      ?? '',
    year:        project?.year        ?? new Date().getFullYear().toString(),
    tools:       project?.tools       ?? '',
    description: project?.description ?? '',
    context:     project?.context     ?? '',
    published:   project?.published   ?? false,
    order:       project?.order       ?? 0,
  })
  const [images, setImages] = useState<string[]>(project?.images ?? [])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const slugify = (s: string) =>
    s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  const set = (k: string, v: unknown) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const payload = { ...form, images, cover_image: images[0] ?? '' }
    const res = await fetch(
      mode === 'create' ? '/api/projects' : `/api/projects/${project?.id}`,
      {
        method: mode === 'create' ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    )

    if (!res.ok) { setError('Une erreur est survenue.'); setSaving(false); return }
    router.push('/admin')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '760px' }}>

      {/* Informations principales */}
      <div style={cardStyle}>
        <p style={{ ...labelStyle, fontSize: '10px', color: '#C4531A', marginBottom: '20px' }}>
          Informations principales
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div>
            <label style={labelStyle}>Titre *</label>
            <input
              style={fieldStyle}
              value={form.title}
              onChange={e => { set('title', e.target.value); if (mode === 'create') set('slug', slugify(e.target.value)) }}
              required
            />
          </div>
          <div>
            <label style={labelStyle}>Slug (URL)</label>
            <input style={fieldStyle} value={form.slug} onChange={e => set('slug', e.target.value)} required />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div>
            <label style={labelStyle}>Catégorie</label>
            <select style={fieldStyle} value={form.category} onChange={e => set('category', e.target.value)}>
              {Object.values(CATEGORIES).map(c => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Client</label>
            <input style={fieldStyle} value={form.client} onChange={e => set('client', e.target.value)} />
          </div>
          <div>
            <label style={labelStyle}>Année</label>
            <input style={fieldStyle} value={form.year} onChange={e => set('year', e.target.value)} />
          </div>
        </div>

        <div>
          <label style={labelStyle}>Outils utilisés</label>
          <input style={fieldStyle} value={form.tools} onChange={e => set('tools', e.target.value)} placeholder="Figma, Illustrator, InDesign…" />
        </div>
      </div>

      {/* Description */}
      <div style={cardStyle}>
        <p style={{ ...labelStyle, fontSize: '10px', color: '#C4531A', marginBottom: '20px' }}>
          Contenu
        </p>
        <div style={{ marginBottom: '16px' }}>
          <label style={labelStyle}>Description *</label>
          <textarea
            style={{ ...fieldStyle, resize: 'vertical' }}
            rows={4}
            value={form.description}
            onChange={e => set('description', e.target.value)}
            required
          />
        </div>
        <div>
          <label style={labelStyle}>Contexte / objectifs (optionnel)</label>
          <textarea
            style={{ ...fieldStyle, resize: 'vertical' }}
            rows={3}
            value={form.context ?? ''}
            onChange={e => set('context', e.target.value)}
          />
        </div>
      </div>

      {/* Images */}
      <div style={cardStyle}>
        <p style={{ ...labelStyle, fontSize: '10px', color: '#C4531A', marginBottom: '20px' }}>
          Images
        </p>
        <ImageUploader images={images} onChange={setImages} />
      </div>

      {/* Options */}
      <div style={cardStyle}>
        <p style={{ ...labelStyle, fontSize: '10px', color: '#C4531A', marginBottom: '20px' }}>
          Options
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
          <div>
            <label style={labelStyle}>Ordre d'affichage</label>
            <input
              type="number"
              style={{ ...fieldStyle, width: '120px' }}
              value={form.order}
              onChange={e => set('order', parseInt(e.target.value))}
            />
          </div>
        </div>
        <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={form.published}
            onChange={e => set('published', e.target.checked)}
            style={{ width: '16px', height: '16px', accentColor: '#C4531A' }}
          />
          <span style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#6B4A38' }}>
            Publier ce projet (visible sur le portfolio)
          </span>
        </label>
      </div>

      {error && (
        <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#7A2430', marginBottom: '16px' }}>
          {error}
        </p>
      )}

      <div style={{ display: 'flex', gap: '12px' }}>
        <button
          type="submit"
          disabled={saving}
          style={{
            background: saving ? '#8A7A6E' : '#C4531A',
            color: '#F5F0E8',
            padding: '12px 28px',
            borderRadius: '8px',
            border: 'none',
            fontFamily: 'sans-serif',
            fontWeight: 700,
            fontSize: '12px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            cursor: saving ? 'not-allowed' : 'pointer',
          }}
        >
          {saving ? 'Enregistrement…' : mode === 'create' ? 'Créer le projet' : 'Sauvegarder'}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          style={{
            background: 'transparent',
            color: '#6B4A38',
            padding: '12px 28px',
            borderRadius: '8px',
            border: '1px solid rgba(61,43,31,0.15)',
            fontFamily: 'sans-serif',
            fontWeight: 700,
            fontSize: '12px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          Annuler
        </button>
      </div>
    </form>
  )
}