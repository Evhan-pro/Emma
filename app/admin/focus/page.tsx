'use client'
import { useState, useEffect } from 'react'
import { CATEGORIES } from '@/types'
import type { FocusProject, Category } from '@/types'
import { ImageUploader } from '@/components/admin/ImageUploader'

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

export default function AdminFocusPage() {
  const [projects, setProjects] = useState<FocusProject[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState<FocusProject | null>(null)
  const [form, setForm] = useState({ title: '', category: 'edition' as Category, bio: '', order: 0 })
  const [images, setImages] = useState<string[]>([])
  const [saving, setSaving] = useState(false)

  // Drag state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const [savingOrder, setSavingOrder] = useState(false)
  const [savedOrder, setSavedOrder] = useState(false)

  useEffect(() => {
    fetch('/api/focus')
      .then(r => r.json())
      .then(data => { setProjects(data ?? []); setLoading(false) })
  }, [])

  // ─── Drag handlers ────────────────────────────────────────────
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverIndex !== index) setDragOverIndex(index)
  }

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === index) return
    const reordered = [...projects]
    const [moved] = reordered.splice(draggedIndex, 1)
    reordered.splice(index, 0, moved)
    setProjects(reordered)
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const saveOrder = async () => {
    setSavingOrder(true)
    await fetch('/api/focus/reorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: projects.map(p => p.id) }),
    })
    setSavingOrder(false)
    setSavedOrder(true)
    setTimeout(() => setSavedOrder(false), 2500)
  }

  // ─── Form handlers ────────────────────────────────────────────
  const resetForm = () => {
    setForm({ title: '', category: 'edition', bio: '', order: 0 })
    setImages([])
    setEditing(null)
    setShowForm(false)
  }

  const openEdit = (p: FocusProject) => {
    setEditing(p)
    setForm({ title: p.title, category: p.category, bio: p.bio, order: p.order })
    setImages(p.image ? [p.image] : [])
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const payload = { ...form, image: images[0] ?? '' }
    const method = editing ? 'PUT' : 'POST'
    const url = editing ? `/api/focus/${editing.id}` : '/api/focus'
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const saved = await res.json()
    if (editing) {
      setProjects(prev => prev.map(p => p.id === editing.id ? saved : p))
    } else {
      setProjects(prev => [...prev, saved])
    }
    setSaving(false)
    resetForm()
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce projet Focus ?')) return
    await fetch(`/api/focus/${id}`, { method: 'DELETE' })
    setProjects(prev => prev.filter(p => p.id !== id))
  }

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'sans-serif', fontWeight: 800, fontSize: '26px', color: '#3D2B1F', margin: 0 }}>
          Projets Focus
        </h1>
        <button
          onClick={() => { resetForm(); setShowForm(true) }}
          style={{
            background: '#C4531A', color: '#F5F0E8',
            padding: '10px 20px', borderRadius: '8px', border: 'none',
            fontFamily: 'sans-serif', fontWeight: 700, fontSize: '12px',
            letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer',
          }}
        >
          + Nouveau
        </button>
      </div>

      {/* Formulaire */}
      {showForm && (
        <div style={{ ...cardStyle, marginBottom: '32px' }}>
          <p style={{ fontFamily: 'sans-serif', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C4531A', marginBottom: '20px' }}>
            {editing ? 'Modifier le projet Focus' : 'Nouveau projet Focus'}
          </p>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <label style={labelStyle}>Titre *</label>
                <input required style={fieldStyle} value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              </div>
              <div>
                <label style={labelStyle}>Catégorie</label>
                <select style={fieldStyle} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))}>
                  {Object.values(CATEGORIES).map(c => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>Bio (texte affiché au hover) *</label>
              <textarea
                required rows={3}
                style={{ ...fieldStyle, resize: 'vertical' }}
                value={form.bio}
                onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                placeholder="Description courte affichée au survol de l'image…"
              />
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={labelStyle}>Image de couverture</label>
              <p style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E', marginBottom: '10px' }}>
                Seule la première image sera utilisée pour la carte Focus.
              </p>
              <ImageUploader images={images} onChange={setImages} />
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                type="submit" disabled={saving}
                style={{
                  background: saving ? '#8A7A6E' : '#C4531A', color: '#F5F0E8',
                  padding: '10px 24px', borderRadius: '8px', border: 'none',
                  fontFamily: 'sans-serif', fontWeight: 700, fontSize: '12px',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  cursor: saving ? 'not-allowed' : 'pointer',
                }}
              >
                {saving ? 'Enregistrement…' : editing ? 'Sauvegarder' : 'Créer'}
              </button>
              <button
                type="button" onClick={resetForm}
                style={{
                  background: 'transparent', color: '#6B4A38',
                  padding: '10px 24px', borderRadius: '8px',
                  border: '1px solid rgba(61,43,31,0.15)',
                  fontFamily: 'sans-serif', fontWeight: 700, fontSize: '12px',
                  letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer',
                }}
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Save order bar */}
      {projects.length > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: '#FEFCF8', border: '1px solid rgba(61,43,31,0.08)',
          borderRadius: '10px', padding: '12px 20px', marginBottom: '12px',
        }}>
          <p style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#8A7A6E', margin: 0 }}>
            ↕ Glissez les projets pour réordonner — le premier sera affiché en tête
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {savedOrder && (
              <span style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#4A6741' }}>
                ✓ Ordre sauvegardé
              </span>
            )}
            <button
              onClick={saveOrder} disabled={savingOrder}
              style={{
                background: savingOrder ? '#8A7A6E' : '#C4531A', color: '#F5F0E8',
                padding: '8px 18px', borderRadius: '6px', border: 'none',
                fontFamily: 'sans-serif', fontWeight: 700, fontSize: '11px',
                letterSpacing: '0.08em', textTransform: 'uppercase',
                cursor: savingOrder ? 'not-allowed' : 'pointer',
              }}
            >
              {savingOrder ? 'Sauvegarde…' : "Sauvegarder l'ordre"}
            </button>
          </div>
        </div>
      )}

      {/* Liste */}
      {loading ? (
        <p style={{ fontFamily: 'sans-serif', fontSize: '14px', color: '#8A7A6E' }}>Chargement…</p>
      ) : projects.length === 0 ? (
        <p style={{ fontFamily: 'sans-serif', fontSize: '14px', color: '#8A7A6E' }}>
          Aucun projet Focus. Créez le premier.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {projects.map((p, i) => {
            const cat = CATEGORIES[p.category]
            const isDragging = draggedIndex === i
            const isOver = dragOverIndex === i && draggedIndex !== i

            return (
              <div
                key={p.id}
                draggable
                onDragStart={e => handleDragStart(e, i)}
                onDragOver={e => handleDragOver(e, i)}
                onDrop={e => handleDrop(e, i)}
                onDragEnd={handleDragEnd}
                style={{
                  background: '#FEFCF8',
                  border: `1px solid ${isOver ? '#C4531A' : 'rgba(61,43,31,0.08)'}`,
                  borderRadius: '10px',
                  padding: '14px 18px',
                  display: 'grid',
                  gridTemplateColumns: '28px 48px 1fr auto',
                  alignItems: 'center',
                  gap: '14px',
                  cursor: 'grab',
                  opacity: isDragging ? 0.35 : 1,
                  transform: isOver ? 'translateY(-2px)' : 'none',
                  boxShadow: isOver ? '0 4px 12px rgba(196,83,26,0.15)' : 'none',
                  transition: 'opacity 0.15s, transform 0.15s, box-shadow 0.15s, border-color 0.15s',
                  userSelect: 'none',
                }}
              >
                {/* Handle + numéro */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                  <span style={{ fontFamily: 'sans-serif', fontSize: '10px', color: '#8A7A6E' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span style={{ color: '#8A7A6E', fontSize: '14px' }}>⠿</span>
                </div>

                {/* Thumbnail */}
                <div style={{ width: '48px', height: '36px', borderRadius: '5px', overflow: 'hidden', background: '#3D2B1F', flexShrink: 0 }}>
                  {p.image && (
                    <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  )}
                </div>

                {/* Info */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                    <span style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '14px', color: '#3D2B1F' }}>
                      {p.title}
                    </span>
                    <span style={{
                      fontFamily: 'sans-serif', fontSize: '9px', fontWeight: 600,
                      letterSpacing: '0.1em', textTransform: 'uppercase',
                      padding: '2px 7px', borderRadius: '20px',
                      background: cat.bg_color, color: cat.color,
                    }}>
                      {cat.label}
                    </span>
                  </div>
                  <p style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '400px' }}>
                    {p.bio}
                  </p>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => openEdit(p)}
                    style={{
                      fontFamily: 'sans-serif', fontSize: '10px', letterSpacing: '0.06em',
                      textTransform: 'uppercase', padding: '5px 12px', borderRadius: '5px',
                      border: '1px solid rgba(61,43,31,0.15)', color: '#6B4A38',
                      background: 'transparent', cursor: 'pointer',
                    }}
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    style={{
                      fontFamily: 'sans-serif', fontSize: '10px', letterSpacing: '0.06em',
                      textTransform: 'uppercase', padding: '5px 12px', borderRadius: '5px',
                      border: '1px solid rgba(122,36,48,0.2)', color: '#7A2430',
                      background: 'transparent', cursor: 'pointer',
                    }}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}