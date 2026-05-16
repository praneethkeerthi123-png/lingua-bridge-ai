import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

export const Select = ({ className, children, ...props }) => (
  <span className="relative block">
    <select
      className={cn(
        'h-10 w-full appearance-none rounded-lg border border-[var(--input)] bg-[var(--card)] px-3 pr-9 text-sm font-medium text-[var(--foreground)] shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      {children}
    </select>
    <ChevronDown
      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]"
      aria-hidden="true"
    />
  </span>
)
