import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import pool from '@/lib/db'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { rows } = await pool.query(`SELECT * FROM projects ORDER BY "order" ASC`)
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const b = await req.json()
  const { rows } = await pool.query(
    `INSERT INTO projects (slug, title, category, client, year, tools, description, context, images, cover_image, published, "order")
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
    [b.slug, b.title, b.category, b.client, b.year, b.tools, b.description, b.context ?? null, b.images ?? [], b.cover_image ?? '', b.published ?? false, b.order ?? 0]
  )
  return NextResponse.json(rows[0], { status: 201 })
}
