import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import pool from '@/lib/db'

export async function GET() {
  const { rows } = await pool.query(`SELECT * FROM about LIMIT 1`)
  return NextResponse.json(rows[0] ?? null)
}

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const b = await req.json()
  const { rows: existing } = await pool.query(`SELECT id FROM about LIMIT 1`)

  if (existing.length > 0) {
    const { rows } = await pool.query(
      `UPDATE about SET
        bio=$1, years_experience=$2, projects_count=$3, elearning_count=$4,
        skills=$5, tools=$6, experiences=$7, formations=$8, updated_at=NOW()
       WHERE id=$9 RETURNING *`,
      [b.bio, b.years_experience, b.projects_count, b.elearning_count,
       b.skills, b.tools, JSON.stringify(b.experiences), JSON.stringify(b.formations),
       existing[0].id]
    )
    return NextResponse.json(rows[0])
  } else {
    const { rows } = await pool.query(
      `INSERT INTO about (bio, years_experience, projects_count, elearning_count, skills, tools, experiences, formations)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [b.bio, b.years_experience, b.projects_count, b.elearning_count,
       b.skills, b.tools, JSON.stringify(b.experiences), JSON.stringify(b.formations)]
    )
    return NextResponse.json(rows[0])
  }
}
