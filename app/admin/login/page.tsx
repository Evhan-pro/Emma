'use client'
import { signIn } from 'next-auth/react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    if (res?.error) {
      setError('Identifiants incorrects.')
      setLoading(false)
    } else {
      router.push('/admin')
    }
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#F5F0E8' }}>
      <div style={{ background: '#FEFCF8', border: '1px solid rgba(61,43,31,0.08)', borderRadius: '16px', padding: '48px', width: '400px' }}>
        <p style={{ fontFamily: 'sans-serif', fontSize: '13px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C4531A', marginBottom: '32px' }}>
          EE — Admin
        </p>
        <h1 style={{ fontFamily: 'sans-serif', fontSize: '28px', fontWeight: 800, color: '#3D2B1F', marginBottom: '8px' }}>
          Connexion
        </h1>
        <p style={{ fontFamily: 'sans-serif', fontSize: '13px', color: '#8A7A6E', marginBottom: '40px' }}>
          Accès sécurisé au panel de gestion
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A7A6E', marginBottom: '8px' }}>
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="lea@portfolio.fr"
              style={{ width: '100%', padding: '12px 16px', border: '1px solid rgba(61,43,31,0.15)', borderRadius: '8px', fontSize: '14px', color: '#3D2B1F', background: '#F5F0E8', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A7A6E', marginBottom: '8px' }}>
              Mot de passe
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{ width: '100%', padding: '12px 16px', border: '1px solid rgba(61,43,31,0.15)', borderRadius: '8px', fontSize: '14px', color: '#3D2B1F', background: '#F5F0E8', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>

          {error && (
            <p style={{ fontSize: '13px', color: '#7A2430', marginBottom: '16px' }}>{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{ width: '100%', padding: '14px', background: '#C4531A', color: '#F5F0E8', border: 'none', borderRadius: '8px', fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.6 : 1 }}
          >
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  )
}
