import { cn } from '../../utils/cn'

export const Textarea = ({ className, ...props }) => (
  <textarea
    className={cn(
      'min-h-44 w-full resize-none rounded-lg border border-[var(--input)] bg-[var(--card)] px-3 py-3 text-sm leading-6 text-[var(--foreground)] shadow-sm transition-colors placeholder:text-[var(--muted-foreground)] disabled:cursor-not-allowed disabled:opacity-50',
      className,
    )}
    {...props}
  />
)
