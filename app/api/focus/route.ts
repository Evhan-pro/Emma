import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { pool } from '@/lib/db'
 
export async function GET() {
  const { rows } = await pool.query(
    `SELECT * FROM focus_projects ORDER BY "order" ASC`
  )
  return NextResponse.json(rows)
}
 
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
 
  const { title, category, bio, image, order } = await req.json()
  const { rows } = await pool.query(
    `INSERT INTO focus_projects (title, category, bio, image, "order")
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [title, category, bio, image ?? '', order ?? 0]
  )
  return NextResponse.json(rows[0], { status: 201 })
}