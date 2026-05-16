import { useCallback, useState } from 'react'
import { describeLanguagePair, translateText } from '../services/translationService'
import { useTranslationStore } from '../store/useTranslationStore'

export const useTranslate = ({
  initialTranslatedText = '',
  initialDetectedLanguage = '',
  initialProvider = '',
} = {}) => {
  const addTranslation = useTranslationStore((state) => state.addTranslation)
  const [translatedText, setTranslatedText] = useState(initialTranslatedText)
  const [detectedLanguage, setDetectedLanguage] = useState(initialDetectedLanguage)
  const [provider, setProvider] = useState(initialProvider)
  const [error, setError] = useState('')
  const [isTranslating, setIsTranslating] = useState(false)
  const [latestRecord, setLatestRecord] = useState(null)

  const translate = useCallback(
    async ({ inputText, sourceLanguage, targetLanguage, persist = true }) => {
      setError('')
      setIsTranslating(true)

      try {
        const response = await translateText({
          text: inputText,
          sourceLanguage,
          targetLanguage,
        })

        const recordPayload = {
          inputText: inputText.trim(),
          translatedText: response.translatedText,
          sourceLanguage,
          targetLanguage,
          detectedLanguage: response.detectedLanguage,
          provider: response.provider,
        }

        const record = persist ? addTranslation(recordPayload) : recordPayload
        setTranslatedText(response.translatedText)
        setDetectedLanguage(response.detectedLanguage)
        setProvider(response.provider)
        setLatestRecord(record)

        return {
          ...recordPayload,
          id: record?.id,
          pairLabel: describeLanguagePair(sourceLanguage, targetLanguage, response.detectedLanguage),
        }
      } catch (translationError) {
        setError(translationError.message)
        throw translationError
      } finally {
        setIsTranslating(false)
      }
    },
    [addTranslation],
  )

  const resetTranslation = useCallback(() => {
    setTranslatedText('')
    setDetectedLanguage('')
    setProvider('')
    setError('')
    setLatestRecord(null)
  }, [])

  return {
    translatedText,
    detectedLanguage,
    provider,
    error,
    isTranslating,
    latestRecord,
    setTranslatedText,
    resetTranslation,
    translate,
  }
}
