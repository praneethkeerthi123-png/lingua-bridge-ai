import { cn } from '../../utils/cn'

export const Input = ({ className, ...props }) => (
  <input
    className={cn(
      'h-10 w-full rounded-lg border border-[var(--input)] bg-[var(--card)] px-3 text-sm text-[var(--foreground)] shadow-sm transition-colors placeholder:text-[var(--muted-foreground)] disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  />
)
