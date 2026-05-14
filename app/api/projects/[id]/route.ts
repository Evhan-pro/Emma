import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import pool from '@/lib/db'

interface Params { params: { id: string } }

export async function PATCH(req: NextRequest, { params }: Params) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const b = await req.json()
  const fields = Object.keys(b).map((k, i) => `"${k}" = $${i + 1}`).join(', ')
  const values = Object.values(b)
  const { rows } = await pool.query(
    `UPDATE projects SET ${fields} WHERE id = $${values.length + 1} RETURNING *`,
    [...values, params.id]
  )
  return NextResponse.json(rows[0])
}

export async function PUT(req: NextRequest, { params }: Params) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const b = await req.json()
  const { rows } = await pool.query(
    `UPDATE projects SET
      slug=$1, title=$2, category=$3, client=$4, year=$5, tools=$6,
      description=$7, context=$8, images=$9, cover_image=$10,
      published=$11, "order"=$12, updated_at=NOW()
     WHERE id=$13 RETURNING *`,
    [b.slug, b.title, b.category, b.client, b.year, b.tools,
     b.description, b.context ?? null, b.images ?? [], b.cover_image ?? '',
     b.published ?? false, b.order ?? 0, params.id]
  )
  return NextResponse.json(rows[0])
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await pool.query(`DELETE FROM projects WHERE id = $1`, [params.id])
  return new NextResponse(null, { status: 204 })
}
