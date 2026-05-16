import { useEffect, useMemo, useState } from 'react'
import { ArrowLeftRight, Copy, Eraser, Heart, Languages, Volume2 } from 'lucide-react'
import { LanguageSelect } from './LanguageSelect'
import { Badge } from './ui/Badge'
import { Button } from './ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { Input } from './ui/Input'
import { Skeleton } from './ui/Skeleton'
import { Textarea } from './ui/Textarea'
import { useToast } from './ui/toast-context'
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis'
import { useTranslate } from '../hooks/useTranslate'
import { useTranslationStore } from '../store/useTranslationStore'
import { parseTags } from '../utils/formatters'

const MAX_CHARACTERS = 5000

export const TranslationWorkspace = () => {
  const [initialDraft] = useState(() => useTranslationStore.getState().draft)
  const clearDraft = useTranslationStore((state) => state.clearDraft)
  const addFavorite = useTranslationStore((state) => state.addFavorite)
  const { notify } = useToast()
  const { speak, isSpeaking, isSupported: speechSupported } = useSpeechSynthesis()

  const [inputText, setInputText] = useState(initialDraft?.inputText ?? '')
  const [sourceLanguage, setSourceLanguage] = useState(initialDraft?.sourceLanguage ?? 'auto')
  const [targetLanguage, setTargetLanguage] = useState(initialDraft?.targetLanguage ?? 'es')
  const [tagInput, setTagInput] = useState('travel, college')

  const {
    translatedText,
    detectedLanguage,
    provider,
    error,
    isTranslating,
    latestRecord,
    setTranslatedText,
    resetTranslation,
    translate,
  } = useTranslate({
    initialTranslatedText: initialDraft?.translatedText ?? '',
    initialDetectedLanguage: initialDraft?.detectedLanguage ?? '',
    initialProvider: initialDraft?.provider ?? '',
  })

  useEffect(() => {
    if (initialDraft) clearDraft()
  }, [clearDraft, initialDraft])

  const characterCount = inputText.length
  const parsedTags = useMemo(() => parseTags(tagInput), [tagInput])

  const handleTranslate = async () => {
    try {
      await translate({ inputText, sourceLanguage, targetLanguage })
      notify({ title: 'Translation complete', tone: 'success' })
    } catch (translationError) {
      notify({
        title: 'Translation failed',
        description: translationError.message,
        tone: 'error',
      })
    }
  }

  const handleCopy = async () => {
    if (!translatedText) return
    await navigator.clipboard.writeText(translatedText)
    notify({ title: 'Copied translation', tone: 'success' })
  }

  const handleClear = () => {
    setInputText('')
    resetTranslation()
  }

  const handleSwap = () => {
    if (sourceLanguage === 'auto') {
      setSourceLanguage(targetLanguage)
      setTargetLanguage(detectedLanguage && detectedLanguage !== 'auto' ? detectedLanguage : 'en')
    } else {
      setSourceLanguage(targetLanguage)
      setTargetLanguage(sourceLanguage)
    }

    if (translatedText) {
      setInputText(translatedText)
      setTranslatedText(inputText)
    }
  }

  const handleFavorite = () => {
    if (!translatedText.trim()) return

    const favorite = addFavorite(
      latestRecord ?? {
        inputText: inputText.trim(),
        translatedText,
        sourceLanguage,
        targetLanguage,
        detectedLanguage: detectedLanguage || sourceLanguage,
        provider: provider || 'Local workspace',
      },
      parsedTags,
    )

    notify({
      title: favorite ? 'Saved to favorites' : 'Already in favorites',
      tone: favorite ? 'success' : 'info',
    })
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <Card>
        <CardHeader className="border-b border-[var(--border)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
              Translation workspace
            </CardTitle>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] md:min-w-[34rem]">
              <LanguageSelect
                id="source-language"
                label="From"
                includeAuto
                value={sourceLanguage}
                onChange={setSourceLanguage}
              />
              <div className="flex items-end justify-center">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={handleSwap}
                  aria-label="Swap languages"
                  title="Swap languages"
                >
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
              <LanguageSelect
                id="target-language"
                label="To"
                value={targetLanguage}
                onChange={setTargetLanguage}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="grid gap-5 pt-5 lg:grid-cols-2">
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="translator-input" className="text-sm font-semibold">
                Source text
              </label>
              <span className="text-xs text-[var(--muted-foreground)]">
                {characterCount.toLocaleString()} / {MAX_CHARACTERS.toLocaleString()}
              </span>
            </div>
            <Textarea
              id="translator-input"
              value={inputText}
              maxLength={MAX_CHARACTERS}
              onChange={(event) => setInputText(event.target.value)}
              placeholder="Type text for translation..."
              aria-describedby="translator-error"
            />
            {error ? (
              <p id="translator-error" className="text-sm font-medium text-[var(--destructive)]">
                {error}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={handleTranslate} isLoading={isTranslating}>
                Translate
              </Button>
              <Button type="button" variant="outline" onClick={handleClear}>
                <Eraser className="h-4 w-4" aria-hidden="true" />
                Clear
              </Button>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">Translated output</span>
              {provider ? <Badge>{provider}</Badge> : null}
            </div>
            <div className="min-h-44 rounded-lg border border-[var(--input)] bg-[var(--muted)] p-3 text-sm leading-6">
              {isTranslating ? (
                <div className="space-y-3">
                  <Skeleton className="h-4 w-11/12" />
                  <Skeleton className="h-4 w-9/12" />
                  <Skeleton className="h-4 w-10/12" />
                </div>
              ) : translatedText ? (
                <p>{translatedText}</p>
              ) : (
                <p className="text-[var(--muted-foreground)]">Output appears here after translation.</p>
              )}
            </div>
            {detectedLanguage ? (
              <p className="text-xs text-[var(--muted-foreground)]">
                Detected source: {detectedLanguage.toUpperCase()}
              </p>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleCopy}
                disabled={!translatedText}
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                Copy
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => speak(translatedText, targetLanguage)}
                disabled={!translatedText || !speechSupported || isSpeaking}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                Speak
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleFavorite}
                disabled={!translatedText}
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                Save
              </Button>
            </div>
          </section>
        </CardContent>
      </Card>

      <aside className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
        <h2 className="text-lg font-semibold">Saved phrase metadata</h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
          Tags keep favorites searchable across travel, college, business, interview, and support workflows.
        </p>
        <label htmlFor="favorite-tags" className="mt-5 block text-sm font-semibold">
          Favorite tags
        </label>
        <Input
          id="favorite-tags"
          className="mt-2"
          value={tagInput}
          onChange={(event) => setTagInput(event.target.value)}
          placeholder="travel, business"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {parsedTags.map((tag) => (
            <Badge key={tag}>#{tag}</Badge>
          ))}
        </div>
      </aside>
    </div>
  )
}
