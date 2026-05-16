import { cn } from '../utils/cn'

export const StatCard = ({ icon: Icon, label, value, detail, className }) => (
  <section
    className={cn(
      'rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm',
      className,
    )}
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-[var(--muted-foreground)]">{label}</p>
        <p className="mt-2 text-3xl font-bold tracking-normal">{value}</p>
      </div>
      {Icon ? (
        <span className="rounded-lg bg-[var(--muted)] p-3 text-[var(--primary)]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      ) : null}
    </div>
    {detail ? <p className="mt-4 text-sm text-[var(--muted-foreground)]">{detail}</p> : null}
  </section>
)
