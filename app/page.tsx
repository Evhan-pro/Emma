import type { Metadata } from 'next'
import { getAllProjects } from '@/lib/data'
import { ProjectListing } from '@/components/project/ProjectListing'
import { getSettings } from '@/lib/settings'
import { DynamicHero } from '@/components/project/DynamicHero'

export const metadata: Metadata = {
  title: 'Léa Moreau — Designer Graphique & Directrice Artistique',
}

export const revalidate = 0

export default async function HomePage() {
  const [projects, settings] = await Promise.all([
    getAllProjects(),
    getSettings(),
  ])

  return (
    <>
      <DynamicHero
        name={settings.hero_name || 'Léa Moreau'}
        subtitle={settings.hero_subtitle || 'Designer graphique & directrice artistique'}
        tagline={settings.hero_tagline || 'Paris — Identité · Web · Édition · Affiche'}
        coralColor={settings.color_coral || '#E07A52'}
      />
      <section className="pt-18 pb-20">
        <div className="px-10 md:px-16 flex items-baseline gap-6 pb-10">
          <span className="font-syne text-[11px] font-semibold tracking-[0.2em] uppercase text-gris-chaud">
            Projets sélectionnés
          </span>
          <span className="font-syne text-[11px] text-terra">
            — {String(projects.length).padStart(2, '0')}
          </span>
        </div>
        <ProjectListing projects={projects} />
      </section>
    </>
  )
}
