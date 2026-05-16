import { cn } from '../../utils/cn'

export const Badge = ({ className, ...props }) => (
  <span
    className={cn(
      'inline-flex items-center rounded-md border border-transparent bg-[var(--muted)] px-2.5 py-1 text-xs font-semibold text-[var(--muted-foreground)]',
      className,
    )}
    {...props}
  />
)
