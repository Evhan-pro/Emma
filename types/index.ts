export type Category =
  | 'identite'
  | 'web'
  | 'edition'
  | 'affiche'
  | 'logo'

export interface Project {
  id: string
  slug: string
  title: string
  category: Category
  client: string
  year: string
  tools: string
  description: string
  context?: string
  images: string[]        // Supabase Storage public URLs
  cover_image: string     // first image used as thumbnail
  published: boolean
  order: number
  created_at: string
  updated_at: string
}

export interface FocusProject {
  id: string
  title: string
  category: Category
  bio: string             // short description shown on hover
  image: string
  order: number
}

export interface AboutContent {
  bio: string
  years_experience: number
  projects_count: number
  elearning_count: number
  skills: string[]
  tools: string[]
  experiences: Experience[]
  formations: Formation[]
}

export interface Experience {
  id: string
  role: string
  company: string
  start: string
  end: string | null      // null = present
  description?: string
}

export interface Formation {
  id: string
  degree: string
  school: string
  year: string
}

export interface CategoryMeta {
  id: Category
  label: string
  color: string
  bg_color: string
}

export const CATEGORIES: Record<Category, CategoryMeta> = {
  identite: { id: 'identite', label: 'Identité', color: '#C4531A', bg_color: 'rgba(196,83,26,0.1)' },
  web:      { id: 'web',      label: 'Web',       color: '#C8941A', bg_color: 'rgba(200,148,26,0.1)' },
  edition:  { id: 'edition',  label: 'Édition',   color: '#7A2430', bg_color: 'rgba(122,36,48,0.1)' },
  affiche:  { id: 'affiche',  label: 'Affiche',   color: '#2B4A5E', bg_color: 'rgba(43,74,94,0.12)' },
  logo:     { id: 'logo',     label: 'Logo',      color: '#4A6741', bg_color: 'rgba(74,103,65,0.1)' },
}
