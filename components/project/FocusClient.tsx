'use client'
import Image from 'next/image'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { FocusProject, Category } from '@/types'
import { CATEGORIES } from '@/types'

const TABS: { id: Category | 'orizon'; label: string }[] = [
  { id: 'edition',  label: 'Édition' },
  { id: 'web',      label: 'Web' },
  { id: 'affiche',  label: 'Affiche' },
  { id: 'logo',     label: 'Logo' },
  { id: 'orizon',   label: 'Orizon Formation' },
]

interface Props { projects: FocusProject[] }

export function FocusClient({ projects }: Props) {
  const [activeTab, setActiveTab] = useState<Category | 'orizon'>('edition')

  const filtered = projects.filter((p) => p.category === activeTab)

  return (
    <div className="pt-16">
      {/* Page title */}
      <div className="px-10 md:px-16 pt-20 pb-0">
        <h1
          className="font-syne font-black tracking-tight text-brun leading-[0.92]"
          style={{ fontSize: 'clamp(40px, 7vw, 88px)' }}
        >
          Focus
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-brun/10 px-10 md:px-16 mt-8 overflow-x-auto">
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`relative py-3 px-5 font-dm text-[12px] tracking-[0.08em] uppercase whitespace-nowrap transition-colors duration-350 border-b-2 -mb-px
              ${activeTab === id
                ? 'text-terra border-terra'
                : 'text-gris-chaud border-transparent hover:text-terra'
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="px-10 md:px-16 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'orizon' ? (
              <OrizonSection />
            ) : (
              <div
                className="grid gap-6"
                style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}
              >
                {filtered.map((project) => (
                  <FocusCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function FocusCard({ project }: { project: FocusProject }) {
  return (
    <div className="relative rounded-lg overflow-hidden bg-brun group cursor-default aspect-[4/3]">
      {/* Image */}
      {project.image ? (
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-[1.04] group-hover:brightness-40"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-brun to-brun-light group-hover:brightness-50 transition-all duration-500" />
      )}

      {/* Hover bio */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 opacity-0 group-hover:opacity-100 transition-opacity duration-350">
        <h4 className="font-syne font-bold text-[17px] text-ivory mb-2">
          {project.title}
        </h4>
        <p className="font-dm text-[13px] leading-[1.65] text-ivory/75">
          {project.bio}
        </p>
      </div>
    </div>
  )
}

function OrizonSection() {
  return (
    <div>
      {/* Feature card */}
      <div className="relative bg-brun rounded-xl p-14 mb-12 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-terra rounded-l-xl" />

        <p className="font-dm text-[10px] tracking-[0.2em] uppercase text-coral mb-4">
          Alternance · 2021 — 2024
        </p>
        <h2 className="font-syne font-black text-ivory mb-2" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
          Orizon Formation
        </h2>
        <p className="font-dm text-[14px] text-ivory/50 mb-10">
          Designer graphique & conceptrice e-learning
        </p>

        <div className="flex gap-16">
          {[
            { num: '3', label: 'Années' },
            { num: '48', label: 'Modules e-learning' },
            { num: '200+', label: 'Visuels produits' },
          ].map(({ num, label }) => (
            <div key={label}>
              <div className="font-syne font-black text-terra" style={{ fontSize: 'clamp(36px, 5vw, 56px)' }}>
                {num}
              </div>
              <div className="font-dm text-[12px] tracking-[0.06em] uppercase text-ivory/50 mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Narrative */}
      <div className="max-w-2xl">
        <p className="font-dm text-[15px] leading-[1.9] text-brun-light mb-5">
          Pendant 3 ans en alternance chez Orizon Formation, j'ai conçu l'ensemble des supports
          graphiques d'une société spécialisée dans la formation professionnelle à distance.
        </p>
        <p className="font-dm text-[15px] leading-[1.9] text-brun-light">
          Création de modules e-learning interactifs, illustrations pédagogiques, motion design léger,
          interfaces Articulate Storyline, et charte graphique interne. Un terrain d'expérimentation
          où rigueur pédagogique et exigence visuelle cohabitent.
        </p>
      </div>
    </div>
  )
}
