import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect, notFound } from 'next/navigation'
import { pool } from '@/lib/db'
import { ProjectForm } from '@/components/admin/ProjectForm'

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/admin/login')

  // Sécurité : "nouveau" ne doit pas arriver ici
  if (params.id === 'nouveau') redirect('/admin/projets/nouveau')

  // Valider que c'est bien un UUID
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
  if (!uuidRegex.test(params.id)) notFound()

  const { rows } = await pool.query(
    `SELECT * FROM projects WHERE id = $1 LIMIT 1`,
    [params.id]
  )

  if (!rows[0]) notFound()

  return (
    <div>
      <h1 className="font-syne font-black text-[26px] text-brun mb-8">
        Modifier — {rows[0].title}
      </h1>
      <ProjectForm project={rows[0]} mode="edit" />
    </div>
  )
}