import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getAllProjectsAdmin } from '@/lib/data'
import type { Project } from '@/types'
import { AdminProjectList } from '@/components/admin/AdminProjectList'
import Link from 'next/link'

export default async function AdminPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/admin/login')

  const projects = await getAllProjectsAdmin()

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-syne font-black text-[26px] text-brun">Projets</h1>
        <Link
          href="/admin/projets/nouveau"
          className="bg-terra text-ivory px-5 py-2.5 rounded-lg font-syne font-bold text-[12px] tracking-[0.08em] uppercase hover:bg-bordeaux transition-colors"
        >
          + Nouveau projet
        </Link>
      </div>
      <AdminProjectList projects={projects as Project[]} />
    </div>
  )
}
