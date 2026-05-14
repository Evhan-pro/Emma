'use client'
import { useState, useRef, useCallback } from 'react'

interface Props {
  images: string[]
  onChange: (images: string[]) => void
}

export function ImageUploader({ images, onChange }: Props) {
  const [draggingOver, setDraggingOver] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const uploadFiles = async (files: File[]) => {
    setUploading(true)
    const urls: string[] = []
    for (const file of files) {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const { url } = await res.json()
      urls.push(url)
    }
    onChange([...images, ...urls])
    setUploading(false)
  }

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault()
    setDraggingOver(false)
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'))
    if (files.length) await uploadFiles(files)
  }, [images])

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (files.length) await uploadFiles(files)
    e.target.value = ''
  }

  const removeImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index))
  }

  // Drag to reorder
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverIndex(index)
  }

  const handleDropOnImage = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === index) return
    const reordered = [...images]
    const [moved] = reordered.splice(draggedIndex, 1)
    reordered.splice(index, 0, moved)
    onChange(reordered)
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const moveImage = (from: number, to: number) => {
    if (to < 0 || to >= images.length) return
    const reordered = [...images]
    const [moved] = reordered.splice(from, 1)
    reordered.splice(to, 0, moved)
    onChange(reordered)
  }

  return (
    <div>
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDraggingOver(true) }}
        onDragLeave={() => setDraggingOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        style={{
          border: `2px dashed ${draggingOver ? '#C4531A' : 'rgba(61,43,31,0.15)'}`,
          borderRadius: '10px',
          padding: '32px',
          textAlign: 'center',
          cursor: 'pointer',
          background: draggingOver ? 'rgba(196,83,26,0.04)' : 'transparent',
          transition: 'all 0.2s',
          marginBottom: '16px',
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={handleFileInput}
        />
        <div style={{ fontSize: '24px', marginBottom: '8px' }}>▦</div>
        <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#8A7A6E', margin: 0 }}>
          {uploading
            ? 'Envoi en cours…'
            : draggingOver
            ? 'Relâchez pour uploader'
            : 'Glissez des images ici ou cliquez pour sélectionner'}
        </p>
        <p style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E', marginTop: '4px' }}>
          PNG, JPG, WebP — plusieurs fichiers acceptés
        </p>
      </div>

      {/* Image grid */}
      {images.length > 0 && (
        <div>
          <p style={{ fontFamily: 'sans-serif', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A7A6E', marginBottom: '10px' }}>
            {images.length} image{images.length > 1 ? 's' : ''} — glissez pour réordonner
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '10px' }}>
            {images.map((url, i) => (
              <div
                key={url + i}
                draggable
                onDragStart={(e) => handleDragStart(e, i)}
                onDragOver={(e) => handleDragOver(e, i)}
                onDrop={(e) => handleDropOnImage(e, i)}
                onDragEnd={handleDragEnd}
                style={{
                  position: 'relative',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  aspectRatio: '4/3',
                  background: '#3D2B1F',
                  cursor: 'grab',
                  border: dragOverIndex === i && draggedIndex !== i
                    ? '2px solid #C4531A'
                    : i === 0
                    ? '2px solid #C4531A'
                    : '2px solid transparent',
                  opacity: draggedIndex === i ? 0.4 : 1,
                  transition: 'opacity 0.15s, border 0.15s',
                }}
              >
                <img
                  src={url}
                  alt={`Image ${i + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
                />

                {/* Badge numéro */}
                <div style={{
                  position: 'absolute',
                  top: '6px',
                  left: '6px',
                  background: i === 0 ? '#C4531A' : 'rgba(61,43,31,0.75)',
                  color: '#F5F0E8',
                  fontSize: '10px',
                  fontWeight: 700,
                  fontFamily: 'sans-serif',
                  padding: '2px 7px',
                  borderRadius: '20px',
                  letterSpacing: '0.05em',
                }}>
                  {i === 0 ? '★ Cover' : `#${i + 1}`}
                </div>

                {/* Overlay actions */}
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(30,15,8,0)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  padding: '6px',
                  opacity: 0,
                  transition: 'opacity 0.2s',
                }}
                  className="img-actions"
                  onMouseEnter={e => (e.currentTarget.style.opacity = '1') && (e.currentTarget.style.background = 'rgba(30,15,8,0.5)')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '0') && (e.currentTarget.style.background = 'rgba(30,15,8,0)')}
                >
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      type="button"
                      onClick={() => moveImage(i, i - 1)}
                      disabled={i === 0}
                      style={{
                        background: 'rgba(245,240,232,0.15)',
                        border: 'none',
                        borderRadius: '4px',
                        color: '#F5F0E8',
                        fontSize: '11px',
                        padding: '3px 6px',
                        cursor: i === 0 ? 'not-allowed' : 'pointer',
                        opacity: i === 0 ? 0.3 : 1,
                      }}
                      title="Déplacer à gauche"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(i, i + 1)}
                      disabled={i === images.length - 1}
                      style={{
                        background: 'rgba(245,240,232,0.15)',
                        border: 'none',
                        borderRadius: '4px',
                        color: '#F5F0E8',
                        fontSize: '11px',
                        padding: '3px 6px',
                        cursor: i === images.length - 1 ? 'not-allowed' : 'pointer',
                        opacity: i === images.length - 1 ? 0.3 : 1,
                      }}
                      title="Déplacer à droite"
                    >
                      →
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(i)}
                    style={{
                      background: 'rgba(122,36,48,0.8)',
                      border: 'none',
                      borderRadius: '4px',
                      color: '#F5F0E8',
                      fontSize: '11px',
                      padding: '3px 7px',
                      cursor: 'pointer',
                    }}
                    title="Supprimer"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
          <p style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#C4531A', marginTop: '8px' }}>
            ★ La première image (Cover) sera utilisée comme vignette principale
          </p>
        </div>
      )}
    </div>
  )
}