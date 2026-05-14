'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Project } from '@/types'
import { CategoryPill } from '@/components/ui/CategoryPill'

interface Props { projects: Project[] }

export function ProjectListing({ projects }: Props) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="px-10 md:px-16">
      {projects.map((project, i) => (
        <div
          key={project.id}
          className="border-t border-brun/10 last:border-b last:border-brun/10"
        >
          {/* Row */}
          <div
            className="grid items-center gap-6 py-8 cursor-pointer group"
            style={{ gridTemplateColumns: '1fr auto' }}
            onMouseEnter={() => setOpenId(project.id)}
            onMouseLeave={() => setOpenId(null)}
          >
            <Link
              href={`/projets/${project.slug}`}
              className="flex items-center gap-8"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-syne text-[11px] tracking-[0.1em] text-gris-chaud min-w-[28px]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3
                  className="font-syne font-bold tracking-tight text-brun group-hover:text-terra transition-colors duration-350"
                  style={{ fontSize: 'clamp(20px, 2.5vw, 34px)' }}
                >
                  {project.title}
                </h3>
                <div className="mt-2">
                  <CategoryPill category={project.category} />
                </div>
              </div>
            </Link>

            <Link
              href={`/projets/${project.slug}`}
              className="text-gris-chaud text-xl group-hover:text-terra transition-all duration-350 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
            >
              ↗
            </Link>
          </div>

          {/* Inline preview strip */}
          <AnimatePresence>
            {openId === project.id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <div className="pl-[60px] pb-6">
                  <div className="flex gap-3 overflow-x-auto pb-1">
                    {project.images.slice(0, 4).map((src, j) => (
                      <div key={j} className="relative flex-shrink-0 w-64 h-44 rounded overflow-hidden bg-brun">
                        <Image
                          src={src}
                          alt={`${project.title} ${j + 1}`}
                          fill
                          className="object-cover"
                          sizes="256px"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
