import { useCallback, useEffect, useState } from 'react'
import { getSpeechLocale } from '../constants/languages'

export const useSpeechSynthesis = () => {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voices, setVoices] = useState([])
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

  useEffect(() => {
    if (!isSupported) return undefined

    const loadVoices = () => setVoices(window.speechSynthesis.getVoices())
    loadVoices()
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices)

    return () => {
      window.speechSynthesis.cancel()
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices)
    }
  }, [isSupported])

  const speak = useCallback(
    (text, language = 'en') => {
      if (!isSupported || !text.trim()) return

      window.speechSynthesis.cancel()
      const locale = getSpeechLocale(language)
      const languagePrefix = locale.split('-')[0].toLowerCase()
      const matchingVoice =
        voices.find((voice) => voice.lang.toLowerCase() === locale.toLowerCase()) ??
        voices.find((voice) => voice.lang.toLowerCase().startsWith(languagePrefix))

      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = matchingVoice?.lang ?? locale
      if (matchingVoice) utterance.voice = matchingVoice
      utterance.rate = 0.94
      utterance.pitch = 1
      utterance.onend = () => setIsSpeaking(false)
      utterance.onerror = () => setIsSpeaking(false)

      setIsSpeaking(true)
      window.speechSynthesis.speak(utterance)
    },
    [isSupported, voices],
  )

  const stop = useCallback(() => {
    if (!isSupported) return
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
  }, [isSupported])

  return { isSupported, isSpeaking, speak, stop }
}
