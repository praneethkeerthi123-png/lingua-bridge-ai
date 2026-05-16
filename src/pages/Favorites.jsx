import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, RotateCcw, Trash2 } from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { Select } from '../components/ui/Select'
import { useToast } from '../components/ui/toast-context'
import { getLanguageName } from '../constants/languages'
import { useTranslationStore } from '../store/useTranslationStore'
import { formatDateTime, normalizeSearch } from '../utils/formatters'

export const Favorites = () => {
  const navigate = useNavigate()
  const { notify } = useToast()
  const favorites = useTranslationStore((state) => state.favorites)
  const removeFavorite = useTranslationStore((state) => state.removeFavorite)
  const clearFavorites = useTranslationStore((state) => state.clearFavorites)
  const setDraft = useTranslationStore((state) => state.setDraft)
  const [query, setQuery] = useState('')
  const [tagFilter, setTagFilter] = useState('all')

  const tags = useMemo(
    () => Array.from(new Set(favorites.flatMap((favorite) => favorite.tags ?? []))).sort(),
    [favorites],
  )

  const filteredFavorites = useMemo(() => {
    const search = normalizeSearch(query)

    return favorites.filter((favorite) => {
      const matchesSearch =
        !search ||
        normalizeSearch(favorite.inputText).includes(search) ||
        normalizeSearch(favorite.translatedText).includes(search) ||
        favorite.tags?.some((tag) => normalizeSearch(tag).includes(search))
      const matchesTag = tagFilter === 'all' || favorite.tags?.includes(tagFilter)

      return matchesSearch && matchesTag
    })
  }, [favorites, query, tagFilter])

  const reuseFavorite = (favorite) => {
    setDraft(favorite)
    navigate('/translator')
  }

  const handleClear = () => {
    clearFavorites()
    notify({ title: 'Favorites cleared', tone: 'info' })
  }

  return (
    <PageShell
      eyebrow="Saved phrases"
      title="Favorites"
      description="Tagged translations for recurring travel, college, business, and interview phrases."
      actions={
        <Button type="button" variant="outline" onClick={handleClear} disabled={!favorites.length}>
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Clear saved
        </Button>
      }
    >
      <div className="mb-5 grid gap-3 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm md:grid-cols-[1fr_16rem]">
        <label htmlFor="favorite-search">
          <span className="mb-2 block text-sm font-semibold">Search favorites</span>
          <Input
            id="favorite-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search text or tags..."
          />
        </label>
        <label htmlFor="favorite-tag-filter">
          <span className="mb-2 block text-sm font-semibold">Filter tag</span>
          <Select
            id="favorite-tag-filter"
            value={tagFilter}
            onChange={(event) => setTagFilter(event.target.value)}
          >
            <option value="all">All tags</option>
            {tags.map((tag) => (
              <option key={tag} value={tag}>
                #{tag}
              </option>
            ))}
          </Select>
        </label>
      </div>

      {filteredFavorites.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredFavorites.map((favorite) => (
            <article
              key={favorite.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <Badge>
                  {getLanguageName(favorite.detectedLanguage || favorite.sourceLanguage)} to{' '}
                  {getLanguageName(favorite.targetLanguage)}
                </Badge>
                <Heart className="h-5 w-5 fill-[var(--accent)] text-[var(--accent)]" aria-hidden="true" />
              </div>
              <p className="mt-4 text-sm font-semibold leading-6">{favorite.inputText}</p>
              <p className="mt-3 rounded-lg bg-[var(--muted)] p-3 text-sm leading-6">
                {favorite.translatedText}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(favorite.tags ?? []).map((tag) => (
                  <Badge key={tag}>#{tag}</Badge>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[var(--muted-foreground)]">
                  Saved {formatDateTime(favorite.savedAt)}
                </span>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => reuseFavorite(favorite)}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Reuse
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeFavorite(favorite.id)}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    Remove
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Heart}
          title="No saved phrases"
          description="Save translated output from the translator workspace to build your personal phrase library."
        />
      )}
    </PageShell>
  )
}
