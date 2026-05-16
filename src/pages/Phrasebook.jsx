import { useMemo, useState } from 'react'
import { BookOpenCheck, Languages } from 'lucide-react'
import { LanguageSelect } from '../components/LanguageSelect'
import { PageShell } from '../components/layout/PageShell'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { Input } from '../components/ui/Input'
import { Skeleton } from '../components/ui/Skeleton'
import { useToast } from '../components/ui/toast-context'
import { PHRASE_CATEGORIES } from '../constants/phrasebook'
import { translateText } from '../services/translationService'
import { useTranslationStore } from '../store/useTranslationStore'
import { normalizeSearch } from '../utils/formatters'
import { cn } from '../utils/cn'

export const Phrasebook = () => {
  const { notify } = useToast()
  const addTranslation = useTranslationStore((state) => state.addTranslation)
  const [activeCategory, setActiveCategory] = useState('travel')
  const [targetLanguage, setTargetLanguage] = useState('es')
  const [query, setQuery] = useState('')
  const [loadingPhrase, setLoadingPhrase] = useState('')
  const [results, setResults] = useState({})

  const active = PHRASE_CATEGORIES.find((category) => category.id === activeCategory) ?? PHRASE_CATEGORIES[0]
  const search = normalizeSearch(query)

  const phrases = useMemo(() => {
    return active.phrases.filter((phrase) => normalizeSearch(phrase).includes(search))
  }, [active.phrases, search])

  const handleTranslatePhrase = async (phrase) => {
    setLoadingPhrase(phrase)

    try {
      const response = await translateText({
        text: phrase,
        sourceLanguage: 'en',
        targetLanguage,
      })

      const record = addTranslation({
        inputText: phrase,
        translatedText: response.translatedText,
        sourceLanguage: 'en',
        targetLanguage,
        detectedLanguage: response.detectedLanguage,
        provider: response.provider,
      })

      setResults((current) => ({
        ...current,
        [phrase]: { ...record, category: active.name },
      }))
      notify({ title: 'Phrase translated', tone: 'success' })
    } catch (error) {
      notify({ title: 'Phrase translation failed', description: error.message, tone: 'error' })
    } finally {
      setLoadingPhrase('')
    }
  }

  return (
    <PageShell
      eyebrow="Phrasebook"
      title="Smart phrasebook"
      description="Prebuilt phrases for travel, interviews, college, business, and emergencies."
    >
      <div className="grid gap-5 xl:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
          <div className="grid gap-2" role="tablist" aria-label="Phrase categories">
            {PHRASE_CATEGORIES.map((category) => (
              <Button
                key={category.id}
                type="button"
                variant={activeCategory === category.id ? 'default' : 'ghost'}
                className="justify-start"
                onClick={() => setActiveCategory(category.id)}
              >
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                {category.name}
              </Button>
            ))}
          </div>
        </aside>

        <section className="space-y-5">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
            <div className="grid gap-4 md:grid-cols-[1fr_16rem]">
              <label htmlFor="phrase-search">
                <span className="mb-2 block text-sm font-semibold">Search phrases</span>
                <Input
                  id="phrase-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search travel, college, business..."
                />
              </label>
              <LanguageSelect
                id="phrase-target-language"
                label="Translate to"
                value={targetLanguage}
                onChange={setTargetLanguage}
              />
            </div>
          </div>

          {phrases.length ? (
            <div className="grid gap-4 lg:grid-cols-2">
              {phrases.map((phrase) => {
                const translated = results[phrase]
                const isLoading = loadingPhrase === phrase

                return (
                  <article
                    key={phrase}
                    className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <Badge className={cn(active.accent)}>{active.name}</Badge>
                      <Languages className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-base font-semibold leading-7">{phrase}</p>
                    <div className="mt-4 min-h-20 rounded-lg bg-[var(--muted)] p-3 text-sm leading-6">
                      {isLoading ? (
                        <div className="space-y-3">
                          <Skeleton className="h-4 w-11/12" />
                          <Skeleton className="h-4 w-8/12" />
                        </div>
                      ) : translated ? (
                        <p>{translated.translatedText}</p>
                      ) : (
                        <p className="text-[var(--muted-foreground)]">Ready to translate.</p>
                      )}
                    </div>
                    <Button
                      type="button"
                      className="mt-4 w-full"
                      onClick={() => handleTranslatePhrase(phrase)}
                      isLoading={isLoading}
                    >
                      Translate phrase
                    </Button>
                  </article>
                )
              })}
            </div>
          ) : (
            <EmptyState
              title="No phrases found"
              description="Try a different search inside the selected phrase category."
            />
          )}
        </section>
      </div>
    </PageShell>
  )
}
