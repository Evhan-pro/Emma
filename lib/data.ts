import pool from './db'
import type { Project, AboutContent, FocusProject } from '@/types'

// ─── Projects ───────────────────────────────────────────────────────────────

export async function getAllProjects(): Promise<Project[]> {
  const { rows } = await pool.query(
    `SELECT * FROM projects WHERE published = true ORDER BY "order" ASC`
  )
  return rows
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const { rows } = await pool.query(
    `SELECT * FROM projects WHERE slug = $1 AND published = true LIMIT 1`,
    [slug]
  )
  return rows[0] ?? null
}

export async function getAdjacentProjects(
  currentOrder: number
): Promise<{ prev: Project | null; next: Project | null }> {
  const [prevRes, nextRes] = await Promise.all([
    pool.query(
      `SELECT * FROM projects WHERE published = true AND "order" < $1 ORDER BY "order" DESC LIMIT 1`,
      [currentOrder]
    ),
    pool.query(
      `SELECT * FROM projects WHERE published = true AND "order" > $1 ORDER BY "order" ASC LIMIT 1`,
      [currentOrder]
    ),
  ])
  return {
    prev: prevRes.rows[0] ?? null,
    next: nextRes.rows[0] ?? null,
  }
}

export async function getAllProjectsAdmin(): Promise<Project[]> {
  const { rows } = await pool.query(
    `SELECT * FROM projects ORDER BY "order" ASC`
  )
  return rows
}

// ─── Focus ──────────────────────────────────────────────────────────────────

export async function getFocusProjects(): Promise<FocusProject[]> {
  const { rows } = await pool.query(
    `SELECT * FROM focus_projects ORDER BY "order" ASC`
  )
  return rows
}

// ─── About ──────────────────────────────────────────────────────────────────

export async function getAboutContent(): Promise<AboutContent | null> {
  const { rows } = await pool.query(`SELECT * FROM about LIMIT 1`)
  return rows[0] ?? null
}
