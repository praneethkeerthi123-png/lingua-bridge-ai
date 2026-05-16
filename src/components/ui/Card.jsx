import { cn } from '../../utils/cn'

export const Card = ({ className, ...props }) => (
  <section
    className={cn(
      'rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--card-foreground)] shadow-sm',
      className,
    )}
    {...props}
  />
)

export const CardHeader = ({ className, ...props }) => (
  <div className={cn('space-y-1.5 p-5', className)} {...props} />
)

export const CardTitle = ({ className, ...props }) => (
  <h2 className={cn('text-lg font-semibold tracking-normal', className)} {...props} />
)

export const CardDescription = ({ className, ...props }) => (
  <p className={cn('text-sm text-[var(--muted-foreground)]', className)} {...props} />
)

export const CardContent = ({ className, ...props }) => (
  <div className={cn('p-5 pt-0', className)} {...props} />
)

export const CardFooter = ({ className, ...props }) => (
  <div className={cn('flex items-center gap-3 p-5 pt-0', className)} {...props} />
)
