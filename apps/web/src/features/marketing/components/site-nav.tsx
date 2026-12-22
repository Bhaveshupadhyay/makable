import { NavLink } from 'react-router'
import { cn } from '@/shared/lib/cn'

/** The header's site links: About. */
export function SiteNav({ className }: { className?: string }) {
  return (
    <nav aria-label="Site" className={cn('flex items-center gap-1 text-sm', className)}>
      <NavLink
        to="/about"
        className={({ isActive }) =>
          cn(
            'rounded-md px-2 py-1.5 text-muted-foreground sm:px-2.5 transition-colors hover:bg-accent hover:text-foreground',
            isActive && 'text-foreground',
          )
        }
      >
        About
      </NavLink>
    </nav>
  )
}
