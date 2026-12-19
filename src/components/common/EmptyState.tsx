import type { LucideIcon } from 'lucide-react'

export function EmptyState({ icon: Icon, title, description }: {
  icon: LucideIcon
  title: string
  description: string
}) {
  return (
    <div className="empty-state-card">
      <Icon size={28} aria-hidden="true" />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  )
}
