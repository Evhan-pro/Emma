import type { Category } from '@/types'
import { CATEGORIES } from '@/types'

export function CategoryPill({ category }: { category: Category }) {
  const meta = CATEGORIES[category]
  return (
    <span
      className="pill"
      style={{ background: meta.bg_color, color: meta.color }}
    >
      {meta.label}
    </span>
  )
}
