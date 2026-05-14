'use client'
import { useState } from 'react'

export default function AdminMediasPage() {
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState<{ url: string; name: string }[]>([])
  const [draggingOver, setDraggingOver] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const uploadFiles = async (files: File[]) => {
    setUploading(true)
    for (const file of files) {
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const { url } = await res.json()
      setUploaded(prev => [{ url, name: file.name }, ...prev])
    }
    setUploading(false)
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    setDraggingOver(false)
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'))
    if (files.length) await uploadFiles(files)
  }

  const handleInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? [])
    if (files.length) await uploadFiles(files)
    e.target.value = ''
  }

  const copyUrl = (url: string) => {
    navigator.clipboard.writeText(url)
    setCopied(url)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'sans-serif', fontWeight: 800, fontSize: '26px', color: '#3D2B1F', margin: '0 0 8px' }}>
          Médias
        </h1>
        <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#8A7A6E', margin: 0 }}>
          Uploadez des images pour les utiliser dans vos projets. Copiez l'URL et collez-la dans les formulaires.
        </p>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDraggingOver(true) }}
        onDragLeave={() => setDraggingOver(false)}
        onDrop={handleDrop}
        onClick={() => document.getElementById('media-input')?.click()}
        style={{
          border: `2px dashed ${draggingOver ? '#C4531A' : 'rgba(61,43,31,0.15)'}`,
          borderRadius: '12px',
          padding: '48px',
          textAlign: 'center',
          cursor: 'pointer',
          background: draggingOver ? 'rgba(196,83,26,0.04)' : '#FEFCF8',
          transition: 'all 0.2s',
          marginBottom: '24px',
        }}
      >
        <input id="media-input" type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={handleInput} />
        <div style={{ fontSize: '32px', marginBottom: '12px' }}>▦</div>
        <p style={{ fontFamily: 'sans-serif', fontSize: '15px', color: '#3D2B1F', margin: '0 0 6px', fontWeight: 600 }}>
          {uploading ? 'Envoi en cours…' : draggingOver ? 'Relâchez pour uploader' : 'Glissez des images ici'}
        </p>
        <p style={{ fontFamily: 'sans-serif', fontSize: '12px', color: '#8A7A6E', margin: 0 }}>
          ou cliquez pour sélectionner — PNG, JPG, WebP
        </p>
      </div>

      {/* Uploaded files */}
      {uploaded.length > 0 && (
        <div>
          <p style={{ fontFamily: 'sans-serif', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A7A6E', marginBottom: '12px' }}>
            Images uploadées cette session
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '12px' }}>
            {uploaded.map((file, i) => (
              <div
                key={i}
                style={{
                  background: '#FEFCF8',
                  border: '1px solid rgba(61,43,31,0.08)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
              >
                <div style={{ aspectRatio: '4/3', overflow: 'hidden', background: '#3D2B1F' }}>
                  <img src={file.url} alt={file.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '10px 12px' }}>
                  <p style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#3D2B1F', margin: '0 0 8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {file.name}
                  </p>
                  <button
                    onClick={() => copyUrl(file.url)}
                    style={{
                      width: '100%',
                      padding: '6px',
                      borderRadius: '5px',
                      border: 'none',
                      background: copied === file.url ? '#4A6741' : '#C4531A',
                      color: '#F5F0E8',
                      fontFamily: 'sans-serif',
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      transition: 'background 0.2s',
                    }}
                  >
                    {copied === file.url ? '✓ Copié !' : 'Copier l\'URL'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {uploaded.length === 0 && !uploading && (
        <div style={{
          background: '#FEFCF8',
          border: '1px solid rgba(61,43,31,0.08)',
          borderRadius: '12px',
          padding: '40px',
          textAlign: 'center',
        }}>
          <p style={{ fontFamily: 'sans-serif', fontSize: '14px', color: '#8A7A6E', margin: 0 }}>
            Aucune image uploadée dans cette session.<br />
            Les images uploadées dans les formulaires de projets apparaissent directement dans Supabase Storage.
          </p>
        </div>
      )}
    </div>
  )
}