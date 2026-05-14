import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getAllProjects } from '@/lib/data'
import { CategoryPill } from '@/components/ui/CategoryPill'

export const metadata: Metadata = {
  title: 'Projets graphiques',
  description: 'Tous les projets graphiques de Emma Ely — identité, web, édition, affiche, logo.',
}

export const revalidate = 60

export default async function ProjetsPage() {
  const projects = await getAllProjects()

  return (
    <div className="pt-16">
      {/* Page header */}
      <div className="px-10 md:px-16 pt-20 pb-12">
        <h1
          className="font-syne font-black leading-[0.9] tracking-tight text-brun"
          style={{ fontSize: 'clamp(40px, 7vw, 88px)' }}
        >
          Projets<br />
          <em className="not-italic text-terra">graphiques</em>
        </h1>
      </div>

      {/* Grid */}
      <div
        className="grid gap-0.5"
        style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}
      >
        {projects.map((project) => (
          <Link
            key={project.id}
            href={`/projets/${project.slug}`}
            className="relative aspect-[4/3] overflow-hidden bg-brun group block"
          >
            {/* Image */}
            {project.cover_image && (
              <Image
                src={project.cover_image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-[600ms] ease-smooth group-hover:scale-[1.05]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-[rgba(30,15,8,0)] group-hover:bg-[rgba(30,15,8,0.75)] transition-colors duration-350 flex flex-col justify-end p-6">
              <div className="translate-y-5 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-350">
                <h3 className="font-syne font-bold text-xl text-ivory mb-2">
                  {project.title}
                </h3>
                <CategoryPill category={project.category} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
