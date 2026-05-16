import { useMemo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { BarChart3, Clock3, Heart, Languages } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { StatCard } from '../components/StatCard'
import { EmptyState } from '../components/ui/EmptyState'
import { getLanguageName } from '../constants/languages'
import { useTranslationStore } from '../store/useTranslationStore'
import { compactNumber } from '../utils/formatters'

const chartColors = ['#0f766e', '#2563eb', '#f59e0b', '#dc2626', '#7c3aed', '#16a34a']

const tooltipStyle = {
  borderRadius: 8,
  border: '1px solid var(--border)',
  background: 'var(--card)',
  color: 'var(--foreground)',
}

export const Analytics = () => {
  const analytics = useTranslationStore((state) => state.analytics)
  const historyCount = useTranslationStore((state) => state.history.length)
  const favoriteCount = useTranslationStore((state) => state.favorites.length)

  const languageData = useMemo(
    () =>
      Object.entries(analytics.languageUsage)
        .map(([code, count]) => ({ code, language: getLanguageName(code), count }))
        .sort((a, b) => b.count - a.count),
    [analytics.languageUsage],
  )

  const dailyData = useMemo(
    () =>
      Object.entries(analytics.dailyUsage)
        .map(([date, count]) => ({ date: date.slice(5), count }))
        .sort((a, b) => a.date.localeCompare(b.date)),
    [analytics.dailyUsage],
  )

  const mostUsed = languageData[0]
  const hasData = analytics.totalTranslations > 0

  return (
    <PageShell
      eyebrow="Dashboard"
      title="Analytics dashboard"
      description="A clean view of translation volume, saved phrases, history depth, and language demand."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={BarChart3}
          label="Total translations"
          value={compactNumber(analytics.totalTranslations)}
          detail="Includes workspace, voice, and phrasebook translations."
        />
        <StatCard
          icon={Languages}
          label="Most used language"
          value={mostUsed?.language ?? 'None'}
          detail={mostUsed ? `${mostUsed.count} translations` : 'Translate text to populate usage.'}
        />
        <StatCard icon={Heart} label="Favorites" value={favoriteCount} detail="Saved phrase count." />
        <StatCard icon={Clock3} label="History" value={historyCount} detail="Local records retained." />
      </div>

      {hasData ? (
        <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]">
          <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Language usage</h2>
            <div className="mt-5 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={languageData} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="language" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} fill="#0f766e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
            <h2 className="text-lg font-semibold">Language mix</h2>
            <div className="mt-5 h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Pie
                    data={languageData}
                    dataKey="count"
                    nameKey="language"
                    outerRadius={105}
                    innerRadius={58}
                    paddingAngle={2}
                  >
                    {languageData.map((entry, index) => (
                      <Cell key={entry.code} fill={chartColors[index % chartColors.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm xl:col-span-2">
            <h2 className="text-lg font-semibold">Daily activity</h2>
            <div className="mt-5 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyData} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="date" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="count" stroke="#2563eb" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      ) : (
        <div className="mt-5">
          <EmptyState
            icon={BarChart3}
            title="No analytics yet"
            description="Translate a few phrases to populate the dashboard charts and usage metrics."
          />
        </div>
      )}
    </PageShell>
  )
}
