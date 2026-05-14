'use client'
import { useState, useEffect } from 'react'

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

interface Experience {
  id: string
  role: string
  company: string
  start: string
  end: string | null
}

interface Formation {
  id: string
  degree: string
  school: string
  year: string
}

// ─── Generic draggable list ───────────────────────────────────
function useDraggableList<T>(initial: T[]) {
  const [list, setList] = useState<T[]>(initial)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const onDragStart = (e: React.DragEvent, i: number) => {
    setDraggedIndex(i)
    e.dataTransfer.effectAllowed = 'move'
  }
  const onDragOver = (e: React.DragEvent, i: number) => {
    e.preventDefault()
    if (dragOverIndex !== i) setDragOverIndex(i)
  }
  const onDrop = (e: React.DragEvent, i: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === i) return
    const reordered = [...list]
    const [moved] = reordered.splice(draggedIndex, 1)
    reordered.splice(i, 0, moved)
    setList(reordered)
    setDraggedIndex(null)
    setDragOverIndex(null)
  }
  const onDragEnd = () => { setDraggedIndex(null); setDragOverIndex(null) }

  return { list, setList, draggedIndex, dragOverIndex, onDragStart, onDragOver, onDrop, onDragEnd }
}

export default function AdminAboutPage() {
  const [bio, setBio] = useState('')
  const [years, setYears] = useState(0)
  const [projects, setProjects] = useState(0)
  const [elearning, setElearning] = useState(0)
  const [skills, setSkills] = useState('')
  const [tools, setTools] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  const expDrag = useDraggableList<Experience>([])
  const formDrag = useDraggableList<Formation>([])

  useEffect(() => {
    fetch('/api/about')
      .then(r => r.json())
      .then(data => {
        if (data) {
          setBio(data.bio ?? '')
          setYears(data.years_experience ?? 0)
          setProjects(data.projects_count ?? 0)
          setElearning(data.elearning_count ?? 0)
          setSkills((data.skills ?? []).join('\n'))
          setTools((data.tools ?? []).join('\n'))
          expDrag.setList(data.experiences ?? [])
          formDrag.setList(data.formations ?? [])
        }
        setLoading(false)
      })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const res = await fetch('/api/about', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        bio,
        years_experience: years,
        projects_count: projects,
        elearning_count: elearning,
        skills: skills.split('\n').filter(Boolean),
        tools: tools.split('\n').filter(Boolean),
        experiences: expDrag.list,
        formations: formDrag.list,
      }),
    })
    if (!res.ok) setError('Erreur lors de la sauvegarde.')
    else { setSaved(true); setTimeout(() => setSaved(false), 3000) }
    setSaving(false)
  }

  // ─── Experience helpers ───────────────────────────────────────
  const addExp = () => expDrag.setList(prev => [...prev, { id: Date.now().toString(), role: '', company: '', start: '', end: null }])
  const updateExp = (id: string, key: keyof Experience, value: string | null) =>
    expDrag.setList(prev => prev.map(e => e.id === id ? { ...e, [key]: value } : e))
  const removeExp = (id: string) => expDrag.setList(prev => prev.filter(e => e.id !== id))

  // ─── Formation helpers ────────────────────────────────────────
  const addForm = () => formDrag.setList(prev => [...prev, { id: Date.now().toString(), degree: '', school: '', year: '' }])
  const updateForm = (id: string, key: keyof Formation, value: string) =>
    formDrag.setList(prev => prev.map(f => f.id === id ? { ...f, [key]: value } : f))
  const removeForm = (id: string) => formDrag.setList(prev => prev.filter(f => f.id !== id))

  if (loading) return <p style={{ fontFamily: 'sans-serif', fontSize: '14px', color: '#8A7A6E' }}>Chargement…</p>

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontFamily: 'sans-serif', fontWeight: 800, fontSize: '26px', color: '#3D2B1F', margin: 0 }}>Qui je suis</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {saved && <span style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#4A6741' }}>✓ Sauvegardé</span>}
          {error && <span style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#7A2430' }}>{error}</span>}
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ maxWidth: '760px' }}>

        {/* Bio */}
        <div style={cardStyle}>
          <p style={{ fontFamily: 'sans-serif', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C4531A', marginBottom: '20px', marginTop: 0 }}>Biographie</p>
          <label style={labelStyle}>Texte de présentation</label>
          <textarea style={{ ...fieldStyle, resize: 'vertical' }} rows={6} value={bio} onChange={e => setBio(e.target.value)} placeholder="Je suis…" />
        </div>

        {/* Chiffres */}
        <div style={cardStyle}>
          <p style={{ fontFamily: 'sans-serif', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C4531A', marginBottom: '20px', marginTop: 0 }}>Chiffres clés</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
            {[
              { label: "Années d'expérience", val: years, set: setYears },
              { label: 'Projets graphiques', val: projects, set: setProjects },
              { label: 'Modules e-learning', val: elearning, set: setElearning },
            ].map(({ label, val, set }) => (
              <div key={label}>
                <label style={labelStyle}>{label}</label>
                <input type="number" style={fieldStyle} value={val} onChange={e => set(parseInt(e.target.value) || 0)} />
              </div>
            ))}
          </div>
        </div>

        {/* Compétences & Outils */}
        <div style={cardStyle}>
          <p style={{ fontFamily: 'sans-serif', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C4531A', marginBottom: '20px', marginTop: 0 }}>Compétences & Outils</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Compétences (une par ligne)</label>
              <textarea style={{ ...fieldStyle, resize: 'vertical' }} rows={8} value={skills} onChange={e => setSkills(e.target.value)} placeholder={"Direction artistique\nIdentité visuelle\nTypographie…"} />
            </div>
            <div>
              <label style={labelStyle}>Outils (un par ligne)</label>
              <textarea style={{ ...fieldStyle, resize: 'vertical' }} rows={8} value={tools} onChange={e => setTools(e.target.value)} placeholder={"Figma\nAdobe Illustrator\nInDesign…"} />
            </div>
          </div>
        </div>

        {/* Expériences — draggable */}
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <p style={{ fontFamily: 'sans-serif', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C4531A', margin: 0 }}>Expériences professionnelles</p>
            <button type="button" onClick={addExp} style={{ background: 'transparent', border: '1px solid rgba(61,43,31,0.15)', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6B4A38' }}>
              + Ajouter
            </button>
          </div>

          <p style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E', marginBottom: '12px' }}>
            ↕ Glissez pour réordonner
          </p>

          {expDrag.list.length === 0 && (
            <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#8A7A6E' }}>Aucune expérience. Cliquez sur "+ Ajouter".</p>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {expDrag.list.map((exp, i) => {
              const isDragging = expDrag.draggedIndex === i
              const isOver = expDrag.dragOverIndex === i && expDrag.draggedIndex !== i
              return (
                <div
                  key={exp.id}
                  draggable
                  onDragStart={e => expDrag.onDragStart(e, i)}
                  onDragOver={e => expDrag.onDragOver(e, i)}
                  onDrop={e => expDrag.onDrop(e, i)}
                  onDragEnd={expDrag.onDragEnd}
                  style={{
                    background: '#F5F0E8',
                    borderRadius: '8px',
                    padding: '16px',
                    border: `1px solid ${isOver ? '#C4531A' : 'rgba(61,43,31,0.08)'}`,
                    opacity: isDragging ? 0.35 : 1,
                    transform: isOver ? 'translateY(-2px)' : 'none',
                    boxShadow: isOver ? '0 4px 12px rgba(196,83,26,0.12)' : 'none',
                    transition: 'all 0.15s',
                    cursor: 'grab',
                    userSelect: 'none',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#8A7A6E', fontSize: '16px' }}>⠿</span>
                      <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        Expérience {i + 1}
                      </span>
                    </div>
                    <button type="button" onClick={() => removeExp(exp.id)} style={{ background: 'none', border: 'none', color: '#7A2430', cursor: 'pointer', fontSize: '12px', fontFamily: 'sans-serif' }}>
                      ✕ Supprimer
                    </button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div>
                      <label style={labelStyle}>Rôle / Poste</label>
                      <input style={{ ...fieldStyle, background: '#FEFCF8' }} value={exp.role} onChange={e => updateExp(exp.id, 'role', e.target.value)} placeholder="Designer graphique" />
                    </div>
                    <div>
                      <label style={labelStyle}>Entreprise</label>
                      <input style={{ ...fieldStyle, background: '#FEFCF8' }} value={exp.company} onChange={e => updateExp(exp.id, 'company', e.target.value)} placeholder="Studio XYZ" />
                    </div>
                    <div>
                      <label style={labelStyle}>Début</label>
                      <input style={{ ...fieldStyle, background: '#FEFCF8' }} value={exp.start} onChange={e => updateExp(exp.id, 'start', e.target.value)} placeholder="2021" />
                    </div>
                    <div>
                      <label style={labelStyle}>Fin (vide = aujourd'hui)</label>
                      <input style={{ ...fieldStyle, background: '#FEFCF8' }} value={exp.end ?? ''} onChange={e => updateExp(exp.id, 'end', e.target.value || null)} placeholder="2024 ou laisser vide" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Formations — draggable */}
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <p style={{ fontFamily: 'sans-serif', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C4531A', margin: 0 }}>Formations</p>
            <button type="button" onClick={addForm} style={{ background: 'transparent', border: '1px solid rgba(61,43,31,0.15)', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer', fontFamily: 'sans-serif', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#6B4A38' }}>
              + Ajouter
            </button>
          </div>

          <p style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E', marginBottom: '12px' }}>
            ↕ Glissez pour réordonner
          </p>

          {formDrag.list.length === 0 && (
            <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#8A7A6E' }}>Aucune formation. Cliquez sur "+ Ajouter".</p>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {formDrag.list.map((f, i) => {
              const isDragging = formDrag.draggedIndex === i
              const isOver = formDrag.dragOverIndex === i && formDrag.draggedIndex !== i
              return (
                <div
                  key={f.id}
                  draggable
                  onDragStart={e => formDrag.onDragStart(e, i)}
                  onDragOver={e => formDrag.onDragOver(e, i)}
                  onDrop={e => formDrag.onDrop(e, i)}
                  onDragEnd={formDrag.onDragEnd}
                  style={{
                    background: '#F5F0E8',
                    borderRadius: '8px',
                    padding: '16px',
                    border: `1px solid ${isOver ? '#C4531A' : 'rgba(61,43,31,0.08)'}`,
                    opacity: isDragging ? 0.35 : 1,
                    transform: isOver ? 'translateY(-2px)' : 'none',
                    boxShadow: isOver ? '0 4px 12px rgba(196,83,26,0.12)' : 'none',
                    transition: 'all 0.15s',
                    cursor: 'grab',
                    userSelect: 'none',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#8A7A6E', fontSize: '16px' }}>⠿</span>
                      <span style={{ fontFamily: 'sans-serif', fontSize: '11px', color: '#8A7A6E', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        Formation {i + 1}
                      </span>
                    </div>
                    <button type="button" onClick={() => removeForm(f.id)} style={{ background: 'none', border: 'none', color: '#7A2430', cursor: 'pointer', fontSize: '12px', fontFamily: 'sans-serif' }}>
                      ✕ Supprimer
                    </button>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px', gap: '10px' }}>
                    <div>
                      <label style={labelStyle}>Diplôme</label>
                      <input style={{ ...fieldStyle, background: '#FEFCF8' }} value={f.degree} onChange={e => updateForm(f.id, 'degree', e.target.value)} placeholder="DNA Design graphique" />
                    </div>
                    <div>
                      <label style={labelStyle}>École</label>
                      <input style={{ ...fieldStyle, background: '#FEFCF8' }} value={f.school} onChange={e => updateForm(f.id, 'school', e.target.value)} placeholder="ESAG Penninghen" />
                    </div>
                    <div>
                      <label style={labelStyle}>Année</label>
                      <input style={{ ...fieldStyle, background: '#FEFCF8' }} value={f.year} onChange={e => updateForm(f.id, 'year', e.target.value)} placeholder="2024" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          style={{
            background: saving ? '#8A7A6E' : '#C4531A',
            color: '#F5F0E8', padding: '12px 28px', borderRadius: '8px', border: 'none',
            fontFamily: 'sans-serif', fontWeight: 700, fontSize: '12px',
            letterSpacing: '0.08em', textTransform: 'uppercase',
            cursor: saving ? 'not-allowed' : 'pointer',
          }}
        >
          {saving ? 'Enregistrement…' : 'Sauvegarder'}
        </button>
      </form>
    </div>
  )
}