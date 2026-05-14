import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import pool from '@/lib/db'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { ids } = await req.json()
  if (!Array.isArray(ids)) return NextResponse.json({ error: 'Invalid body' }, { status: 400 })

  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    for (let i = 0; i < ids.length; i++) {
      await client.query(
        `UPDATE focus_projects SET "order" = $1 WHERE id = $2`,
        [i + 1, ids[i]]
      )
    }
    await client.query('COMMIT')
  } catch {
    await client.query('ROLLBACK')
    return NextResponse.json({ error: 'Reorder failed' }, { status: 500 })
  } finally {
    client.release()
  }

  return NextResponse.json({ ok: true })
}