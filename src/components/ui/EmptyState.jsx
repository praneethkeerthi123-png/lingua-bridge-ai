import { SearchX } from 'lucide-react'
import { cn } from '../../utils/cn'

export const EmptyState = ({ icon: Icon = SearchX, title, description, action, className }) => (
  <div
    className={cn(
      'flex min-h-56 flex-col items-center justify-center rounded-lg border border-dashed border-[var(--border)] bg-[var(--card)] p-8 text-center',
      className,
    )}
  >
    <div className="mb-4 rounded-lg bg-[var(--muted)] p-3">
      <Icon className="h-6 w-6 text-[var(--primary)]" aria-hidden="true" />
    </div>
    <h3 className="text-base font-semibold">{title}</h3>
    {description ? (
      <p className="mt-2 max-w-md text-sm text-[var(--muted-foreground)]">{description}</p>
    ) : null}
    {action ? <div className="mt-5">{action}</div> : null}
  </div>
)
