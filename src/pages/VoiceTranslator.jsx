import { useCallback, useState } from 'react'
import { Mic, MicOff, Play, Volume2 } from 'lucide-react'
import { LanguageSelect } from '../components/LanguageSelect'
import { PageShell } from '../components/layout/PageShell'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { Skeleton } from '../components/ui/Skeleton'
import { Textarea } from '../components/ui/Textarea'
import { useToast } from '../components/ui/toast-context'
import { useSpeechRecognition } from '../hooks/useSpeechRecognition'
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis'
import { useTranslate } from '../hooks/useTranslate'

export const VoiceTranslator = () => {
  const { notify } = useToast()
  const [inputText, setInputText] = useState('')
  const [sourceLanguage, setSourceLanguage] = useState('en')
  const [targetLanguage, setTargetLanguage] = useState('hi')
  const { translatedText, provider, error, isTranslating, translate } = useTranslate()
  const { speak, isSpeaking, isSupported: synthesisSupported } = useSpeechSynthesis()

  const handleTranscript = useCallback((transcript) => {
    setInputText((current) => [current, transcript].filter(Boolean).join(' '))
  }, [])

  const {
    isSupported,
    isListening,
    interimTranscript,
    error: speechError,
    startListening,
    stopListening,
  } = useSpeechRecognition({ language: sourceLanguage, onTranscript: handleTranscript })

  const handleTranslate = async () => {
    try {
      await translate({ inputText, sourceLanguage, targetLanguage })
      notify({ title: 'Voice translation ready', tone: 'success' })
    } catch (translationError) {
      notify({ title: 'Voice translation failed', description: translationError.message, tone: 'error' })
    }
  }

  return (
    <PageShell
      eyebrow="Voice"
      title="Voice translator"
      description="Use the browser microphone to capture speech, translate the transcript, and play the translated output aloud."
    >
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <Card>
          <CardHeader className="border-b border-[var(--border)]">
            <div className="grid gap-3 md:grid-cols-2">
              <LanguageSelect
                id="voice-source-language"
                label="Spoken language"
                value={sourceLanguage}
                onChange={setSourceLanguage}
              />
              <LanguageSelect
                id="voice-target-language"
                label="Translate to"
                value={targetLanguage}
                onChange={setTargetLanguage}
              />
            </div>
          </CardHeader>
          <CardContent className="grid gap-5 pt-5 lg:grid-cols-2">
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="voice-input" className="text-sm font-semibold">
                  Speech transcript
                </label>
                {isListening ? <Badge className="bg-rose-100 text-rose-700">Listening</Badge> : null}
              </div>
              <Textarea
                id="voice-input"
                value={inputText}
                onChange={(event) => setInputText(event.target.value)}
                placeholder="Your microphone transcript appears here..."
              />
              {interimTranscript ? (
                <p className="text-sm text-[var(--muted-foreground)]">{interimTranscript}</p>
              ) : null}
              {speechError || !isSupported ? (
                <p className="text-sm font-medium text-[var(--destructive)]">
                  {speechError || 'Speech recognition is unavailable in this browser.'}
                </p>
              ) : null}
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  onClick={isListening ? stopListening : startListening}
                  variant={isListening ? 'destructive' : 'default'}
                  disabled={!isSupported}
                >
                  {isListening ? (
                    <MicOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Mic className="h-4 w-4" aria-hidden="true" />
                  )}
                  {isListening ? 'Stop' : 'Record'}
                </Button>
                <Button type="button" variant="outline" onClick={handleTranslate} isLoading={isTranslating}>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Translate speech
                </Button>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Translated speech</span>
                {provider ? <Badge>{provider}</Badge> : null}
              </div>
              <div className="min-h-44 rounded-lg border border-[var(--input)] bg-[var(--muted)] p-3 text-sm leading-6">
                {isTranslating ? (
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-11/12" />
                    <Skeleton className="h-4 w-8/12" />
                  </div>
                ) : translatedText ? (
                  <p>{translatedText}</p>
                ) : (
                  <p className="text-[var(--muted-foreground)]">Translated voice output appears here.</p>
                )}
              </div>
              {error ? <p className="text-sm font-medium text-[var(--destructive)]">{error}</p> : null}
              <Button
                type="button"
                variant="outline"
                onClick={() => speak(translatedText, targetLanguage)}
                disabled={!translatedText || !synthesisSupported || isSpeaking}
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                Speak translated output
              </Button>
            </section>
          </CardContent>
        </Card>

        <aside className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
          <CardTitle>Browser support</CardTitle>
          <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
            Chrome and Edge provide the most complete Web Speech API support. Manual transcript editing
            keeps the flow usable when microphone access is blocked.
          </p>
        </aside>
      </div>
    </PageShell>
  )
}
