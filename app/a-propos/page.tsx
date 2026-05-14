import type { Metadata } from 'next'
import { getAboutContent } from '@/lib/data'
import type { AboutContent } from '@/types'

export const metadata: Metadata = {
  title: 'Qui je suis',
  description: 'Designer graphique et directrice artistique — parcours, compétences, expériences.',
}

export const revalidate = 60

const DEFAULT: AboutContent = {
  bio: "Je suis Emma Ely, designer graphique et directrice artistique basée à Laval. Mon travail oscille entre identité visuelle, conception éditoriale et design numérique — toujours avec une attention portée à la typographie, à l'espace et au sens.\n\nAprès 3 ans en alternance chez Orizon Formation, j'ai développé une pratique autonome orientée vers des projets culturels, institutionnels et artisanaux. Je crois au design qui sert, qui raconte et qui dure.",
  years_experience: 4,
  projects_count: 62,
  elearning_count: 48,
  skills: ['Direction artistique','Identité visuelle','Typographie','Mise en page','Édition print','Design UI','Illustration','Motion design','E-learning','Sérigraphie'],
  tools: ['Figma','Adobe Illustrator','InDesign','Photoshop','After Effects','Articulate Storyline','Procreate'],
  experiences: [
    { id:'1', role:'Designer graphique indépendante', company:'Paris, France', start:'2024', end:null },
    { id:'2', role:'Designer graphique & conceptrice e-learning', company:'Orizon Formation', start:'2021', end:'2024' },
    { id:'3', role:'DNA Design graphique & numérique', company:'ESAG Penninghen, Paris', start:'2019', end:'2024' },
  ],
  formations: [
    { id:'1', degree:'DNA Design graphique & numérique', school:'ESAG Penninghen, Paris', year:'2024' },
    { id:'2', degree:'MANAA — Mise à niveau arts appliqués', school:'Lycée Paul Poiret, Paris', year:'2019' },
  ],
}

export default async function AboutPage() {
  const data = (await getAboutContent()) ?? DEFAULT

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="px-10 md:px-16 pt-20 pb-16 grid md:grid-cols-2 gap-16 md:gap-24 items-end">
        <h1
          className="font-syne font-black tracking-tight text-brun leading-[0.92]"
          style={{ fontSize: 'clamp(36px, 6vw, 80px)' }}
        >
          Qui<br />
          je <em className="not-italic text-terra">suis</em>
        </h1>
        <div>
          {data.bio.split('\n').filter(Boolean).map((para, i) => (
            <p key={i} className="font-dm text-[15px] leading-[1.85] text-brun-light mb-5 last:mb-0">
              {para}
            </p>
          ))}
        </div>
      </div>

      <hr className="border-brun/8" />

      {/* Stats */}
      <div className="px-10 md:px-16 py-16 bg-ivory-dark grid grid-cols-3 gap-10">
        {[
          { num: data.years_experience, label: "Années d'expérience" },
          { num: data.projects_count,   label: 'Projets graphiques' },
          { num: data.elearning_count,  label: 'Modules e-learning' },
        ].map(({ num, label }) => (
          <div key={label}>
            <div
              className="font-syne font-black text-terra leading-none tracking-tight"
              style={{ fontSize: 'clamp(52px, 8vw, 104px)' }}
            >
              {num}
            </div>
            <div className="font-dm text-[13px] tracking-[0.08em] uppercase text-gris-chaud mt-2">
              {label}
            </div>
          </div>
        ))}
      </div>

      <hr className="border-brun/8" />

      {/* Skills + Timeline */}
      <div className="px-10 md:px-16 py-18 grid md:grid-cols-2 gap-20">
        {/* Left — skills & tools */}
        <div>
          <h2 className="font-syne text-[11px] font-semibold tracking-[0.2em] uppercase text-gris-chaud mb-7">
            Compétences
          </h2>
          <div className="flex flex-wrap gap-2 mb-14">
            {data.skills.map((s) => (
              <span
                key={s}
                className="font-dm text-[13px] text-brun-light border border-brun/15 px-4 py-2 rounded-full hover:border-terra hover:text-terra transition-colors duration-350 cursor-default"
              >
                {s}
              </span>
            ))}
          </div>

          <h2 className="font-syne text-[11px] font-semibold tracking-[0.2em] uppercase text-gris-chaud mb-7">
            Outils
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.tools.map((t) => (
              <span
                key={t}
                className="font-dm text-[13px] text-brun-light border border-brun/15 px-4 py-2 rounded-full hover:border-terra hover:text-terra transition-colors duration-350 cursor-default"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Right — timeline */}
        <div>
          <h2 className="font-syne text-[11px] font-semibold tracking-[0.2em] uppercase text-gris-chaud mb-7">
            Parcours
          </h2>
          <div className="relative">
            {[...data.experiences, ...data.formations].map((item, i) => {
              const isExp = 'role' in item
              return (
                <div
                  key={item.id}
                  className="pl-6 pb-8 border-l border-brun/12 relative last:pb-0"
                >
                  {/* Dot */}
                  <div className="absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full bg-terra border-2 border-ivory" />

                  <p className="font-syne text-[11px] tracking-[0.1em] uppercase text-terra mb-1.5">
                    {isExp
                      ? `${item.start} — ${item.end ?? "Aujourd'hui"}`
                      : item.year
                    }
                  </p>
                  <p className="font-syne font-bold text-[16px] text-brun mb-0.5">
                    {isExp ? item.role : item.degree}
                  </p>
                  <p className="font-dm text-[13px] text-gris-chaud">
                    {isExp ? item.company : item.school}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
