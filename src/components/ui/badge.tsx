import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-mono text-xs uppercase tracking-widest px-2 py-0.5',
        variant === 'default' && 'bg-ink text-paper',
        variant === 'outline' && 'border border-concrete text-asphalt',
        className,
      )}
      {...props}
    />
  )
}
