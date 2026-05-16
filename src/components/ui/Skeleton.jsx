import { cn } from '../../utils/cn'

export const Skeleton = ({ className }) => (
  <div className={cn('relative overflow-hidden rounded-lg bg-[var(--muted)]', className)}>
    <div className="skeleton-shimmer absolute inset-0" />
  </div>
)
