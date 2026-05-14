import type { Metadata } from 'next'
import { getFocusProjects } from '@/lib/data'
import { FocusClient } from '@/components/project/FocusClient'

export const metadata: Metadata = {
  title: 'Focus',
  description: 'Exploration thématique — Édition, Web, Affiche, Logo et Orizon Formation.',
}

export const revalidate = 60

export default async function FocusPage() {
  const projects = await getFocusProjects()
  return <FocusClient projects={projects} />
}
