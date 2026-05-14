import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProjectBySlug, getAdjacentProjects, getAllProjects } from '@/lib/data'
import { CategoryPill } from '@/components/ui/CategoryPill'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  const projects = await getAllProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProjectBySlug(params.slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      images: project.cover_image ? [{ url: project.cover_image }] : [],
    },
  }
}

export const revalidate = 60

export default async function ProjectPage({ params }: Props) {
  const project = await getProjectBySlug(params.slug)
  if (!project) notFound()

  const { prev, next } = await getAdjacentProjects(project.order)

  return (
    <div className="pt-16">
      {/* Back button */}
      <Link
        href="/projets"
        className="inline-flex items-center gap-2 px-10 md:px-16 py-6 font-dm text-[12px] tracking-[0.1em] uppercase text-gris-chaud hover:text-terra transition-colors duration-350"
      >
        ← Retour
      </Link>

      {/* Hero */}
      <div className="relative h-[70vh] overflow-hidden bg-brun">
        {project.cover_image && (
          <Image
            src={project.cover_image}
            alt={project.title}
            fill
            priority
            className="object-cover opacity-70"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(30,15,8,0.88)] via-transparent to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end px-10 md:px-16 pb-14">
          <p className="font-dm text-[11px] tracking-[0.18em] uppercase text-coral mb-3">
            {project.category}
          </p>
          <h1
            className="font-syne font-black tracking-tight text-ivory leading-[0.92]"
            style={{ fontSize: 'clamp(32px, 5.5vw, 72px)' }}
          >
            {project.title}
          </h1>
        </div>
      </div>

      {/* Body */}
      <div className="grid gap-20 px-10 md:px-16 py-18" style={{ gridTemplateColumns: '1fr 320px' }}>
        {/* Description */}
        <div className="max-w-2xl">
          <p className="font-dm text-[15px] leading-[1.9] text-brun-light mb-5">
            {project.description}
          </p>
          {project.context && (
            <p className="font-dm text-[15px] leading-[1.9] text-brun-light">
              {project.context}
            </p>
          )}
        </div>

        {/* Meta */}
        <div>
          {[
            { label: 'Client', value: project.client },
            { label: 'Catégorie', value: project.category },
            { label: 'Année', value: project.year },
            { label: 'Outils', value: project.tools },
          ].map(({ label, value }) => (
            <div key={label} className="border-t border-brun/10 py-5 first:border-t-0">
              <p className="font-dm text-[10px] tracking-[0.15em] uppercase text-gris-chaud mb-1.5">
                {label}
              </p>
              {label === 'Catégorie' ? (
                <CategoryPill category={project.category} />
              ) : (
                <p className="font-syne font-semibold text-[15px] text-brun">{value}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Gallery */}
      {project.images.length > 0 && (
        <div className="grid gap-0.5 pb-20" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
          {project.images.map((src, i) => (
            <div
              key={i}
              className={`relative bg-brun overflow-hidden ${i === 0 ? 'col-span-2 aspect-[16/6]' : 'aspect-[4/3]'}`}
            >
              <Image
                src={src}
                alt={`${project.title} — vue ${i + 1}`}
                fill
                className="object-cover"
                sizes={i === 0 ? '100vw' : '50vw'}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>
      )}

      {/* Navigation prev / next */}
      <div className="flex justify-between items-center px-10 md:px-16 py-10 border-t border-brun/10">
        {prev ? (
          <Link
            href={`/projets/${prev.slug}`}
            className="flex items-center gap-2 font-syne text-[13px] font-semibold tracking-[0.08em] uppercase text-brun-light hover:text-terra transition-colors duration-350"
          >
            ← {prev.title}
          </Link>
        ) : <div />}

        <span className="font-dm text-[11px] tracking-[0.12em] uppercase text-gris-chaud">
          {String(project.order).padStart(2,'0')} / {String(project.order + (next ? 1 : 0)).padStart(2,'0')}
        </span>

        {next ? (
          <Link
            href={`/projets/${next.slug}`}
            className="flex items-center gap-2 font-syne text-[13px] font-semibold tracking-[0.08em] uppercase text-brun-light hover:text-terra transition-colors duration-350"
          >
            {next.title} →
          </Link>
        ) : <div />}
      </div>
    </div>
  )
}
