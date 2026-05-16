import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BarChart3,
  BookMarked,
  Clock3,
  Heart,
  Home,
  Languages,
  Menu,
  MessageSquareText,
  Mic2,
  Sparkles,
  X,
} from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { Button } from '../ui/Button'
import { cn } from '../../utils/cn'

const navItems = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Translator', to: '/translator', icon: Languages },
  { label: 'Voice', to: '/voice', icon: Mic2 },
  { label: 'Phrasebook', to: '/phrasebook', icon: BookMarked },
  { label: 'History', to: '/history', icon: Clock3 },
  { label: 'Favorites', to: '/favorites', icon: Heart },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
  { label: 'About', to: '/about', icon: MessageSquareText },
]

const Brand = () => (
  <NavLink to="/" className="flex items-center gap-3" aria-label="LinguaBridge AI home">
    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm">
      <Sparkles className="h-5 w-5" aria-hidden="true" />
    </span>
    <span className="min-w-0">
      <span className="block truncate text-sm font-bold">LinguaBridge AI</span>
      <span className="block truncate text-xs text-[var(--muted-foreground)]">Multilingual workspace</span>
    </span>
  </NavLink>
)

const Navigation = ({ onNavigate }) => (
  <nav className="grid gap-1" aria-label="Primary navigation">
    {navItems.map((item) => {
      const Icon = item.icon

      return (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-[var(--muted-foreground)] transition-colors hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
              isActive && 'bg-[var(--muted)] text-[var(--foreground)]',
            )
          }
        >
          <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{item.label}</span>
        </NavLink>
      )
    })}
  </nav>
)

export const AppLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-[var(--border)] bg-[var(--card)] px-4 py-5 lg:block">
        <Brand />
        <div className="mt-8">
          <Navigation />
        </div>
        <div className="absolute bottom-5 left-4 right-4 rounded-lg border border-[var(--border)] bg-[var(--muted)] p-4">
          <p className="text-sm font-semibold">Ready for cloud sync</p>
          <p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">
            Built with local-first history and a service layer prepared for Supabase or Firebase.
          </p>
        </div>
      </aside>

      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur lg:ml-72">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 lg:hidden">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Brand />
          </div>
          <div className="hidden lg:block">
            <p className="text-sm font-semibold">Product translator dashboard</p>
            <p className="text-xs text-[var(--muted-foreground)]">
              Translate, speak, save, and analyze multilingual work.
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.aside
              className="h-full w-[min(20rem,86vw)] border-r border-[var(--border)] bg-[var(--card)] p-4"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            >
              <div className="flex items-center justify-between gap-3">
                <Brand />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
              <div className="mt-8">
                <Navigation onNavigate={() => setMobileOpen(false)} />
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <main className="lg:ml-72">
        <Outlet />
      </main>
    </div>
  )
}
