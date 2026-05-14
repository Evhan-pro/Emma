// app/api/focus/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { pool } from '@/lib/db'

interface Params { params: { id: string } }

export async function PUT(req: NextRequest, { params }: Params) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { title, category, bio, image, order } = await req.json()
  const { rows } = await pool.query(
    `UPDATE focus_projects SET title=$1, category=$2, bio=$3, image=$4, "order"=$5
     WHERE id=$6 RETURNING *`,
    [title, category, bio, image ?? '', order ?? 0, params.id]
  )
  return NextResponse.json(rows[0])
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  await pool.query(`DELETE FROM focus_projects WHERE id = $1`, [params.id])
  return new NextResponse(null, { status: 204 })
}