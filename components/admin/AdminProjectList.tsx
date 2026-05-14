'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useRef } from 'react'
import type { Project } from '@/types'
import { CATEGORIES } from '@/types'

export function AdminProjectList({ projects: initial }: { projects: Project[] }) {
  const [list, setList] = useState(initial)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  // ─── Drag handlers ───────────────────────────────────────────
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
    const reordered = [...list]
    const [moved] = reordered.splice(draggedIndex, 1)
    reordered.splice(index, 0, moved)
    setList(reordered)
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  // ─── Save order to DB ─────────────────────────────────────────
  const saveOrder = async () => {
    setSaving(true)
    await fetch('/api/projects/reorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: list.map(p => p.id) }),
    })
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  // ─── Other actions ────────────────────────────────────────────
  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce projet ?')) return
    const res = await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    if (res.ok) setList(prev => prev.filter(p => p.id !== id))
  }

  const togglePublish = async (project: Project) => {
    const res = await fetch(`/api/projects/${project.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !project.published }),
    })
    if (res.ok) setList(prev =>
      prev.map(p => p.id === project.id ? { ...p, published: !p.published } : p)
    )
  }

  if (!list.length) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 0', fontFamily: 'sans-serif', fontSize: '14px', color: '#8A7A6E' }}>
        Aucun projet.{' '}
        <Link href="/admin/projets/nouveau" style={{ color: '#C4531A' }}>
          Créer le premier.
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Save order bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#FEFCF8',
        border: '1px solid rgba(61,43,31,0.08)',
        borderRadius: '10px',
        padding: '12px 20px',
        marginBottom: '12px',
      }}>
        <p style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#8A7A6E', margin: 0 }}>
          ↕ Glissez les projets pour réordonner — le premier sera affiché en tête du portfolio
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {saved && (
            <span style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#4A6741' }}>
              ✓ Ordre sauvegardé
            </span>
          )}
          <button
            onClick={saveOrder}
            disabled={saving}
            style={{
              background: saving ? '#8A7A6E' : '#C4531A',
              color: '#F5F0E8',
              padding: '8px 18px',
              borderRadius: '6px',
              border: 'none',
              fontFamily: 'sans-serif',
              fontWeight: 700,
              fontSize: '11px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              cursor: saving ? 'not-allowed' : 'pointer',
            }}
          >
            {saving ? 'Sauvegarde…' : 'Sauvegarder l\'ordre'}
          </button>
        </div>
      </div>

      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {list.map((project, i) => {
          const cat = CATEGORIES[project.category]
          const isDragging = draggedIndex === i
          const isOver = dragOverIndex === i && draggedIndex !== i

          return (
            <div
              key={project.id}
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
              {/* Drag handle + order number */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                <span style={{ fontFamily: 'sans-serif', fontSize: '10px', color: '#8A7A6E', letterSpacing: '0.05em' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span style={{ color: '#8A7A6E', fontSize: '14px', lineHeight: 1 }}>⠿</span>
              </div>

              {/* Thumbnail */}
              <div style={{ width: '48px', height: '36px', borderRadius: '5px', overflow: 'hidden', background: '#3D2B1F', flexShrink: 0, position: 'relative' }}>
                {project.cover_image && (
                  <Image
                    src={project.cover_image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                )}
              </div>

              {/* Info */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                  <span style={{ fontFamily: 'sans-serif', fontWeight: 700, fontSize: '14px', color: '#3D2B1F' }}>
                    {project.title}
                  </span>
                  <span style={{
                    fontFamily: 'sans-serif',
                    fontSize: '9px',
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '2px 7px',
                    borderRadius: '20px',
                    background: cat.bg_color,
                    color: cat.color,
                  }}>
                    {cat.label}
                  </span>
                  {!project.published && (
                    <span style={{
                      fontFamily: 'sans-serif',
                      fontSize: '9px',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      padding: '2px 7px',
                      borderRadius: '20px',
                      background: 'rgba(61,43,31,0.07)',
                      color: '#8A7A6E',
                    }}>
                      Brouillon
                    </span>
                  )}
                </div>
                <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E' }}>
                  {project.year} · /projets/{project.slug}
                </span>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <button
                  onClick={() => togglePublish(project)}
                  style={{
                    fontFamily: 'sans-serif',
                    fontSize: '10px',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    padding: '5px 12px',
                    borderRadius: '5px',
                    border: '1px solid rgba(61,43,31,0.15)',
                    color: '#6B4A38',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  {project.published ? 'Dépublier' : 'Publier'}
                </button>
                <Link
                  href={`/admin/projets/${project.id}`}
                  style={{
                    fontFamily: 'sans-serif',
                    fontSize: '10px',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    padding: '5px 12px',
                    borderRadius: '5px',
                    border: '1px solid rgba(61,43,31,0.15)',
                    color: '#6B4A38',
                    background: 'transparent',
                    textDecoration: 'none',
                  }}
                >
                  Modifier
                </Link>
                <button
                  onClick={() => handleDelete(project.id)}
                  style={{
                    fontFamily: 'sans-serif',
                    fontSize: '10px',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    padding: '5px 12px',
                    borderRadius: '5px',
                    border: '1px solid rgba(122,36,48,0.2)',
                    color: '#7A2430',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  Supprimer
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}