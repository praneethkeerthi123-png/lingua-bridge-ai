import { useCallback, useEffect, useRef, useState } from 'react'
import { getSpeechLocale } from '../constants/languages'

export const useSpeechRecognition = ({ language = 'en', onTranscript }) => {
  const recognitionRef = useRef(null)
  const [isListening, setIsListening] = useState(false)
  const [interimTranscript, setInterimTranscript] = useState('')
  const [error, setError] = useState('')

  const isSupported =
    typeof window !== 'undefined' &&
    (window.SpeechRecognition || window.webkitSpeechRecognition)

  useEffect(() => {
    if (!isSupported) return undefined

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new Recognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = getSpeechLocale(language === 'auto' ? 'en' : language)

    recognition.onresult = (event) => {
      let interim = ''
      let finalTranscript = ''

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const transcript = event.results[index][0].transcript
        if (event.results[index].isFinal) {
          finalTranscript += transcript
        } else {
          interim += transcript
        }
      }

      setInterimTranscript(interim)

      if (finalTranscript) {
        onTranscript?.(finalTranscript.trim())
      }
    }

    recognition.onerror = (event) => {
      setError(event.error || 'Speech recognition failed.')
      setIsListening(false)
    }

    recognition.onend = () => setIsListening(false)
    recognitionRef.current = recognition

    return () => recognition.stop()
  }, [isSupported, language, onTranscript])

  const startListening = useCallback(() => {
    if (!recognitionRef.current) {
      setError('Speech recognition is not supported in this browser.')
      return
    }

    setError('')
    setInterimTranscript('')
    setIsListening(true)
    recognitionRef.current.start()
  }, [])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setIsListening(false)
  }, [])

  return {
    isSupported,
    isListening,
    interimTranscript,
    error,
    startListening,
    stopListening,
  }
}
