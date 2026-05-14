'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface NavLinks {
  home: string
  projets: string
  focus: string
  apropos: string
}

interface Props {
  logo?: string
  links?: NavLinks
}

const defaultLinks: NavLinks = {
  home:    'Accueil',
  projets: 'Projets',
  focus:   'Focus',
  apropos: 'Qui je suis',
}

export function Navbar({ logo = 'Léa Moreau', links = defaultLinks }: Props) {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const isAdmin = pathname.startsWith('/admin')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (isAdmin) return null

  const navLinks = [
    { href: '/',         label: links.home },
    { href: '/projets',  label: links.projets },
    { href: '/focus',    label: links.focus },
    { href: '/a-propos', label: links.apropos },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-400 ease-smooth
        ${scrolled
          ? 'bg-ivory/90 backdrop-blur-md border-b border-brun/[0.08]'
          : 'bg-transparent'
        }`}
    >
      <nav className="flex items-center justify-between h-full px-10 max-w-[1600px] mx-auto">
        <Link
          href="/"
          className="font-syne font-bold text-sm tracking-[0.1em] uppercase text-brun hover:text-terra transition-colors duration-350"
        >
          {logo}
        </Link>

        <ul className="hidden md:flex gap-9 items-center">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href))
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`relative font-dm text-[13px] tracking-[0.04em] uppercase transition-colors duration-350
                    ${active ? 'text-terra' : 'text-brun-light hover:text-terra'}`}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-terra"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-px bg-brun transition-transform duration-350 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-px bg-brun transition-opacity duration-350 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-px bg-brun transition-transform duration-350 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="md:hidden absolute top-16 left-0 right-0 bg-ivory/95 backdrop-blur-md border-b border-brun/10 py-6"
          >
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block px-10 py-4 font-syne text-sm font-semibold tracking-[0.1em] uppercase text-brun-light hover:text-terra transition-colors"
              >
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
