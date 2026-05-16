import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  BookMarked,
  BriefcaseBusiness,
  GraduationCap,
  Headphones,
  Plane,
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { StatCard } from '../components/StatCard'
import { useTranslationStore } from '../store/useTranslationStore'
import { compactNumber } from '../utils/formatters'

const audiences = [
  { label: 'Students', icon: GraduationCap, detail: 'Assignments, study groups, interviews' },
  { label: 'Travelers', icon: Plane, detail: 'Bookings, directions, emergency phrases' },
  { label: 'Businesses', icon: BriefcaseBusiness, detail: 'Proposals, meetings, customer notes' },
  { label: 'Support teams', icon: Headphones, detail: 'Fast multilingual responses' },
]

export const Home = () => {
  const analytics = useTranslationStore((state) => state.analytics)
  const historyCount = useTranslationStore((state) => state.history.length)
  const favoritesCount = useTranslationStore((state) => state.favorites.length)

  return (
    <div>
      <section
        className="relative overflow-hidden border-b border-[var(--border)] bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(8, 32, 42, 0.92), rgba(8, 32, 42, 0.68), rgba(8, 32, 42, 0.28)), url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=80')",
        }}
      >
        <div className="mx-auto grid min-h-[72svh] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-3xl text-white"
          >
            <Badge className="border-white/20 bg-white/12 text-white backdrop-blur">
              Production-ready internship project
            </Badge>
            <h1 className="mt-6 text-4xl font-bold tracking-normal sm:text-6xl">
              LinguaBridge AI
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/82 sm:text-lg">
              A multilingual translator platform built for real student, travel, business, and
              customer-support workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/translator">
                  Open translator
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/35 bg-white/10 text-white hover:bg-white/20">
                <Link to="/voice">Try voice mode</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="rounded-lg border border-white/18 bg-slate-950/70 p-4 text-white shadow-2xl backdrop-blur"
          >
            <div className="flex items-center justify-between border-b border-white/12 pb-3">
              <div>
                <p className="text-sm font-semibold">Live workspace</p>
                <p className="text-xs text-white/55">Auto detect to Spanish</p>
              </div>
              <Badge className="bg-emerald-400/15 text-emerald-100">Online</Badge>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-lg bg-white/8 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/48">Input</p>
                <p className="mt-3 text-sm leading-6">
                  Can you help me prepare for the interview tomorrow?
                </p>
              </div>
              <div className="rounded-lg bg-teal-400/14 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-teal-100/65">Output</p>
                <p className="mt-3 text-sm leading-6">
                  Puedes ayudarme a prepararme para la entrevista de manana?
                </p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              <div className="rounded-lg bg-white/8 p-3">
                <p className="text-xl font-bold">{compactNumber(analytics.totalTranslations)}</p>
                <p className="mt-1 text-xs text-white/55">Translations</p>
              </div>
              <div className="rounded-lg bg-white/8 p-3">
                <p className="text-xl font-bold">{historyCount}</p>
                <p className="mt-1 text-xs text-white/55">History</p>
              </div>
              <div className="rounded-lg bg-white/8 p-3">
                <p className="text-xl font-bold">{favoritesCount}</p>
                <p className="mt-1 text-xs text-white/55">Saved</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {audiences.map((audience) => (
            <StatCard
              key={audience.label}
              icon={audience.icon}
              label={audience.label}
              value={audience.label}
              detail={audience.detail}
            />
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-[var(--muted)] p-3 text-[var(--primary)]">
                <BookMarked className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-bold tracking-normal">Local-first phrase memory</h2>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  The app keeps the latest 50 translations offline and lets users save tagged phrases.
                </p>
              </div>
            </div>
          </section>
          <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="rounded-lg bg-[var(--muted)] p-3 text-[var(--primary)]">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-xl font-bold tracking-normal">Usage analytics</h2>
                <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                  Language usage, history volume, and favorites are visualized in dashboard cards.
                </p>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  )
}
