'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const items = [
  { href: '/admin',            icon: '◈', label: 'Projets' },
  { href: '/admin/focus',      icon: '◉', label: 'Focus' },
  { href: '/admin/categories', icon: '⬡', label: 'Catégories' },
  { href: '/admin/a-propos',   icon: '✦', label: 'Qui je suis' },
  { href: '/admin/medias',     icon: '▦', label: 'Médias' },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[220px] bg-brun flex flex-col flex-shrink-0 min-h-screen">
      {/* Logo */}
      <div className="px-6 py-8">
        <span className="font-syne font-bold text-[13px] tracking-[0.1em] uppercase text-ivory/80">
          EE Admin
        </span>
      </div>

      <p className="px-6 font-dm text-[10px] tracking-[0.2em] uppercase text-ivory/30 mb-3">
        Navigation
      </p>

      <nav className="flex-1">
        {items.map(({ href, icon, label }) => {
          const active = pathname === href || (href !== '/admin' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-6 py-3.5 font-dm text-[13px] border-l-2 transition-all duration-350
                ${active
                  ? 'text-ivory bg-ivory/5 border-terra'
                  : 'text-ivory/55 border-transparent hover:text-ivory hover:bg-ivory/5'
                }`}
            >
              <span className="text-[14px]">{icon}</span>
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Sign out */}
      <div className="px-6 py-8 border-t border-ivory/10">
        <button
          onClick={() => signOut({ callbackUrl: '/admin/login' })}
          className="font-dm text-[12px] tracking-[0.06em] uppercase text-ivory/30 hover:text-ivory/60 transition-colors"
        >
          Déconnexion
        </button>
      </div>
    </aside>
  )
}
