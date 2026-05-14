import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { PageTransition } from '@/components/ui/PageTransition'
import { Providers } from './providers'
import { getSettings, buildCssVars } from '@/lib/settings'
import { PathnameBroadcaster } from '@/components/ui/PathnameBroadcaster'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: 'Léa Moreau — Designer Graphique', template: '%s | Léa Moreau' },
  description: 'Designer graphique et directrice artistique basée à Paris.',
}

export const revalidate = 0

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  const cssVars = buildCssVars(settings)

  return (
    <html lang="fr" className={`${syne.variable} ${dmSans.variable}`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: cssVars }} />
      </head>
      <body className="bg-ivory text-brun antialiased overflow-x-hidden">
        <Providers>
          {/* Broadcasts current pathname to parent (admin design preview) */}
          <PathnameBroadcaster />
          <CustomCursor />
          <Navbar
            logo={settings.nav_logo}
            links={{
              home:    settings.nav_link_home    || 'Accueil',
              projets: settings.nav_link_projets || 'Projets',
              focus:   settings.nav_link_focus   || 'Focus',
              apropos: settings.nav_link_apropos || 'Qui je suis',
            }}
          />
          <PageTransition>{children}</PageTransition>
        </Providers>
      </body>
    </html>
  )
}
