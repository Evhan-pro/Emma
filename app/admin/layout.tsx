'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { signOut } from 'next-auth/react'

const navItems = [
  { href: '/admin',          icon: '◈', label: 'Projets' },
  { href: '/admin/focus',    icon: '◉', label: 'Focus' },
  { href: '/admin/a-propos', icon: '✦', label: 'Qui je suis' },
  { href: '/admin/medias',   icon: '▦', label: 'Médias' },
  { href: '/admin/design', icon: '◐', label: 'Design' },
]

function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside style={{
      width: '220px',
      minHeight: '100vh',
      background: '#3D2B1F',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
    }}>
      <div style={{ padding: '32px 24px 24px' }}>
        <span style={{
          fontFamily: 'sans-serif',
          fontWeight: 700,
          fontSize: '13px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase' as const,
          color: 'rgba(245,240,232,0.7)',
        }}>
          EE Admin
        </span>
      </div>

      <p style={{
        padding: '0 24px',
        fontSize: '10px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase' as const,
        color: 'rgba(245,240,232,0.25)',
        marginBottom: '8px',
      }}>
        Navigation
      </p>

      <nav style={{ flex: 1 }}>
        {navItems.map(({ href, icon, label }) => {
          const active = pathname === href || (href !== '/admin' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 24px',
                fontSize: '13px',
                borderLeft: `2px solid ${active ? '#C4531A' : 'transparent'}`,
                color: active ? '#F5F0E8' : 'rgba(245,240,232,0.5)',
                background: active ? 'rgba(245,240,232,0.05)' : 'transparent',
                textDecoration: 'none',
              }}
            >
              <span>{icon}</span>
              {label}
            </Link>
          )
        })}
      </nav>

      <div style={{ padding: '24px', borderTop: '1px solid rgba(245,240,232,0.08)' }}>
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '12px',
            letterSpacing: '0.06em',
            textTransform: 'uppercase' as const,
            color: 'rgba(245,240,232,0.3)',
            cursor: 'pointer',
          }}
        >
          Déconnexion
        </button>
      </div>
    </aside>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isLoginPage = pathname === '/admin/login'

  if (isLoginPage) {
    return <>{children}</>
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <AdminSidebar />
      <main style={{
        flex: 1,
        padding: '40px',
        background: '#F5F0E8',
        overflowY: 'auto' as const,
      }}>
        {children}
      </main>
    </div>
  )
}