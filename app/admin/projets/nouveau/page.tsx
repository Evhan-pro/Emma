import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { ProjectForm } from '@/components/admin/ProjectForm'

export default async function NewProjectPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect('/admin/login')

  return (
    <div>
      <h1 className="font-syne font-black text-[26px] text-brun mb-8">
        Nouveau projet
      </h1>
      <ProjectForm mode="create" />
    </div>
  )
}