import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy, RotateCcw, Trash2 } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { useToast } from '../components/ui/toast-context'
import { LANGUAGES, getLanguageName } from '../constants/languages'
import { useTranslationStore } from '../store/useTranslationStore'
import { formatDateTime, normalizeSearch, relativeTime } from '../utils/formatters'

export const History = () => {
  const navigate = useNavigate()
  const { notify } = useToast()
  const history = useTranslationStore((state) => state.history)
  const removeHistoryItem = useTranslationStore((state) => state.removeHistoryItem)
  const clearHistory = useTranslationStore((state) => state.clearHistory)
  const setDraft = useTranslationStore((state) => state.setDraft)
  const [query, setQuery] = useState('')
  const [languageFilter, setLanguageFilter] = useState('all')

  const filteredHistory = useMemo(() => {
    const search = normalizeSearch(query)
    return history.filter((item) => {
      const matchesSearch =
        !search ||
        normalizeSearch(item.inputText).includes(search) ||
        normalizeSearch(item.translatedText).includes(search)
      const matchesLanguage =
        languageFilter === 'all' ||
        item.sourceLanguage === languageFilter ||
        item.detectedLanguage === languageFilter ||
        item.targetLanguage === languageFilter

      return matchesSearch && matchesLanguage
    })
  }, [history, languageFilter, query])

  const reuseTranslation = (item) => {
    setDraft(item)
    navigate('/translator')
  }

  const copyTranslation = async (item) => {
    await navigator.clipboard.writeText(item.translatedText)
    notify({ title: 'Copied from history', tone: 'success' })
  }

  return (
    <PageShell
      eyebrow="Offline history"
      title="Translation history"
      description="The latest 50 translations stay available locally for search, reuse, and cleanup."
      actions={
        <Button type="button" variant="outline" onClick={clearHistory} disabled={!history.length}>
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Clear all
        </Button>
      }
    >
      <div className="mb-5 grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm md:grid-cols-[1fr_16rem]">
        <label htmlFor="history-search">
          <span className="mb-2 block text-sm font-semibold">Search history</span>
          <Input
            id="history-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by source or translated text..."
          />
        </label>
        <label htmlFor="history-language-filter">
          <span className="mb-2 block text-sm font-semibold">Filter language</span>
          <Select
            id="history-language-filter"
            value={languageFilter}
            onChange={(event) => setLanguageFilter(event.target.value)}
          >
            <option value="all">All languages</option>
            {LANGUAGES.map((language) => (
              <option key={language.code} value={language.code}>
                {language.name}
              </option>
            ))}
          </Select>
        </label>
      </div>

      {filteredHistory.length ? (
        <div className="grid gap-4">
          {filteredHistory.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>
                      {getLanguageName(item.detectedLanguage || item.sourceLanguage)} to{' '}
                      {getLanguageName(item.targetLanguage)}
                    </Badge>
                    <span className="text-xs text-[var(--muted-foreground)]" title={formatDateTime(item.createdAt)}>
                      {relativeTime(item.createdAt)}
                    </span>
                  </div>
                  <p className="mt-4 text-sm font-semibold leading-6">{item.inputText}</p>
                  <p className="mt-3 rounded-lg bg-[var(--muted)] p-3 text-sm leading-6">
                    {item.translatedText}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => reuseTranslation(item)}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reuse
                  </Button>
                  <Button type="button" variant="outline" size="sm" onClick={() => copyTranslation(item)}>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeHistoryItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Delete
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No history items"
          description="Translations you create from the workspace, voice mode, or phrasebook will appear here."
        />
      )}
    </PageShell>
  )
}
