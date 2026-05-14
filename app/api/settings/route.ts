import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import pool from '@/lib/db'

// GET /api/settings — returns all settings as { key: value }
export async function GET() {
  const { rows } = await pool.query(
    `SELECT key, value, category, label FROM site_settings ORDER BY category, key`
  )
  // Return as flat map for easy use
  const map: Record<string, string> = {}
  rows.forEach((r: any) => { map[r.key] = r.value })
  return NextResponse.json({ map, rows })
}

// PUT /api/settings — update multiple settings at once
// body: { key: value, key: value, ... }
export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const client = await pool.connect()

  try {
    await client.query('BEGIN')
    for (const [key, value] of Object.entries(body)) {
      await client.query(
        `UPDATE site_settings SET value = $1, updated_at = NOW() WHERE key = $2`,
        [String(value), key]
      )
    }
    await client.query('COMMIT')
  } catch (err) {
    await client.query('ROLLBACK')
    return NextResponse.json({ error: 'Update failed' }, { status: 500 })
  } finally {
    client.release()
  }

  return NextResponse.json({ ok: true })
}
