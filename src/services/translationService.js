import axios from 'axios'
import { getLanguageByCode, getLanguageName } from '../constants/languages'

const API_URL = import.meta.env.VITE_TRANSLATION_API_URL
const API_KEY = import.meta.env.VITE_TRANSLATION_API_KEY
const PROVIDER = import.meta.env.VITE_TRANSLATION_PROVIDER ?? 'google'
const GOOGLE_TRANSLATE_URL = 'https://translate.googleapis.com/translate_a/single'

const SAMPLE_TRANSLATIONS = {
  es: {
    hello: 'hola',
    'good morning': 'buenos dias',
    'thank you': 'gracias',
    'where is the nearest train station?': 'donde esta la estacion de tren mas cercana?',
    'i need medical help immediately.': 'necesito ayuda medica inmediatamente.',
    'let us schedule a meeting for tomorrow.': 'programemos una reunion para manana.',
  },
  fr: {
    hello: 'bonjour',
    'good morning': 'bonjour',
    'thank you': 'merci',
    'where is the nearest train station?': 'ou se trouve la gare la plus proche ?',
    'i need medical help immediately.': 'j ai besoin d aide medicale immediatement.',
    'let us schedule a meeting for tomorrow.': 'planifions une reunion pour demain.',
  },
  de: {
    hello: 'hallo',
    'good morning': 'guten morgen',
    'thank you': 'danke',
    'where is the nearest train station?': 'wo ist der nachste bahnhof?',
    'i need medical help immediately.': 'ich brauche sofort medizinische hilfe.',
    'let us schedule a meeting for tomorrow.': 'lassen sie uns fur morgen ein meeting planen.',
  },
  hi: {
    hello: 'नमस्ते',
    'good morning': 'सुप्रभात',
    'thank you': 'धन्यवाद',
    'where is the nearest train station?': 'सबसे नजदीकी रेलवे स्टेशन कहाँ है?',
    'i need medical help immediately.': 'मुझे तुरंत चिकित्सा सहायता चाहिए।',
    'let us schedule a meeting for tomorrow.': 'आइए कल के लिए एक बैठक तय करें।',
  },
  te: {
    hello: 'హలో',
    hi: 'హాయ్',
    'how are you': 'మీరు ఎలా ఉన్నారు?',
    'how are you?': 'మీరు ఎలా ఉన్నారు?',
    'what is your name': 'మీ పేరు ఏమిటి?',
    'what is your name?': 'మీ పేరు ఏమిటి?',
    'my name is': 'నా పేరు',
    'i am a student': 'నేను ఒక విద్యార్థిని.',
    'i am going to college': 'నేను కళాశాలకు వెళ్తున్నాను.',
    'i need help': 'నాకు సహాయం కావాలి.',
    'please help me': 'దయచేసి నాకు సహాయం చేయండి.',
    'where are you going': 'మీరు ఎక్కడికి వెళ్తున్నారు?',
    'where are you going?': 'మీరు ఎక్కడికి వెళ్తున్నారు?',
    'i want to learn telugu': 'నేను తెలుగు నేర్చుకోవాలనుకుంటున్నాను.',
    'good morning': 'శుభోదయం',
    'good night': 'శుభరాత్రి',
    'thank you': 'ధన్యవాదాలు',
    'thank you very much': 'చాలా ధన్యవాదాలు',
    'see you tomorrow': 'రేపు కలుద్దాం.',
    'can you help me?': 'మీరు నాకు సహాయం చేయగలరా?',
    'can you help me prepare for the interview tomorrow?':
      'రేపటి ఇంటర్వ్యూ కోసం సిద్ధం కావడానికి మీరు నాకు సహాయం చేయగలరా?',
    'where is the nearest train station?': 'సమీప రైల్వే స్టేషన్ ఎక్కడ ఉంది?',
    'i need medical help immediately.': 'నాకు వెంటనే వైద్య సహాయం కావాలి.',
    'let us schedule a meeting for tomorrow.': 'రేపటికి సమావేశం షెడ్యూల్ చేద్దాం.',
  },
  ta: {
    hello: 'வணக்கம்',
    'good morning': 'காலை வணக்கம்',
    'thank you': 'நன்றி',
    'where is the nearest train station?': 'அருகிலுள்ள ரயில் நிலையம் எங்கே?',
    'i need medical help immediately.': 'எனக்கு உடனே மருத்துவ உதவி தேவை.',
    'let us schedule a meeting for tomorrow.': 'நாளைக்கு ஒரு கூட்டத்தை திட்டமிடலாம்.',
  },
  zh: {
    hello: '你好',
    'good morning': '早上好',
    'thank you': '谢谢',
    'where is the nearest train station?': '最近的火车站在哪里？',
    'i need medical help immediately.': '我需要立即医疗帮助。',
    'let us schedule a meeting for tomorrow.': '我们安排明天开会吧。',
  },
  ja: {
    hello: 'こんにちは',
    'good morning': 'おはようございます',
    'thank you': 'ありがとうございます',
    'where is the nearest train station?': '最寄りの駅はどこですか？',
    'i need medical help immediately.': 'すぐに医療 सहायताが必要です。',
    'let us schedule a meeting for tomorrow.': '明日の会議を予定しましょう。',
  },
  ar: {
    hello: 'مرحبا',
    'good morning': 'صباح الخير',
    'thank you': 'شكرا',
    'where is the nearest train station?': 'اين اقرب محطة قطار؟',
    'i need medical help immediately.': 'احتاج الى مساعدة طبية فورا.',
    'let us schedule a meeting for tomorrow.': 'لنحدد اجتماعا ليوم غد.',
  },
}

const WORD_TRANSLATIONS = {
  es: { i: 'yo', need: 'necesito', help: 'ayuda', meeting: 'reunion', college: 'universidad' },
  fr: { i: 'je', need: 'besoin', help: 'aide', meeting: 'reunion', college: 'universite' },
  de: { i: 'ich', need: 'brauche', help: 'hilfe', meeting: 'meeting', college: 'hochschule' },
  hi: { i: 'मैं', need: 'चाहिए', help: 'मदद', meeting: 'बैठक', college: 'कॉलेज' },
  te: {
    a: 'ఒక',
    am: 'ఉన్నాను',
    and: 'మరియు',
    are: 'ఉన్నారు',
    book: 'పుస్తకం',
    business: 'వ్యాపారం',
    can: 'చేయగలరు',
    class: 'తరగతి',
    college: 'కళాశాల',
    come: 'రండి',
    computer: 'కంప్యూటర్',
    day: 'రోజు',
    doctor: 'వైద్యుడు',
    english: 'ఇంగ్లీష్',
    exam: 'పరీక్ష',
    food: 'ఆహారం',
    friend: 'స్నేహితుడు',
    go: 'వెళ్ళు',
    going: 'వెళ్తున్నారు',
    good: 'మంచి',
    hello: 'హలో',
    help: 'సహాయం',
    home: 'ఇల్లు',
    hospital: 'ఆసుపత్రి',
    how: 'ఎలా',
    i: 'నేను',
    interview: 'ఇంటర్వ్యూ',
    is: 'ఉంది',
    learn: 'నేర్చుకోండి',
    market: 'మార్కెట్',
    me: 'నాకు',
    meeting: 'సమావేశం',
    morning: 'ఉదయం',
    my: 'నా',
    name: 'పేరు',
    need: 'కావాలి',
    office: 'ఆఫీస్',
    please: 'దయచేసి',
    project: 'ప్రాజెక్ట్',
    school: 'పాఠశాల',
    speak: 'మాట్లాడండి',
    station: 'స్టేషన్',
    student: 'విద్యార్థి',
    teacher: 'ఉపాధ్యాయుడు',
    telugu: 'తెలుగు',
    thank: 'ధన్యవాదాలు',
    thanks: 'ధన్యవాదాలు',
    this: 'ఇది',
    ticket: 'టికెట్',
    to: 'కు',
    tomorrow: 'రేపు',
    train: 'రైలు',
    translate: 'అనువదించండి',
    travel: 'ప్రయాణం',
    want: 'కావాలి',
    water: 'నీరు',
    what: 'ఏమిటి',
    where: 'ఎక్కడ',
    you: 'మీరు',
    your: 'మీ',
  },
  ta: { i: 'நான்', need: 'வேண்டும்', help: 'உதவி', meeting: 'கூட்டம்', college: 'கல்லூரி' },
  zh: { i: '我', need: '需要', help: '帮助', meeting: '会议', college: '大学' },
}

const detectLanguage = (text) => {
  if (/[\u0900-\u097F]/.test(text)) return 'hi'
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te'
  if (/[\u0B80-\u0BFF]/.test(text)) return 'ta'
  if (/[\u4E00-\u9FFF]/.test(text)) return 'zh'
  if (/[\u3040-\u30ff]/.test(text)) return 'ja'
  if (/[\u0600-\u06FF]/.test(text)) return 'ar'
  if (/\b(gracias|hola|buenos|donde)\b/i.test(text)) return 'es'
  if (/\b(merci|bonjour|gare|reunion)\b/i.test(text)) return 'fr'
  if (/\b(danke|hallo|guten|bahnhof)\b/i.test(text)) return 'de'
  return 'en'
}

const normalizePhrase = (text) => text.trim().toLowerCase().replace(/\s+/g, ' ')

const translateWithGoogle = async ({ text, sourceLanguage, targetLanguage }) => {
  const response = await axios.get(GOOGLE_TRANSLATE_URL, {
    params: {
      client: 'gtx',
      sl: sourceLanguage === 'auto' ? 'auto' : sourceLanguage,
      tl: targetLanguage,
      dt: 't',
      q: text,
    },
  })

  const translatedText = response.data?.[0]
    ?.map((sentence) => sentence?.[0])
    .filter(Boolean)
    .join('')
    .trim()

  if (!translatedText) {
    throw new Error('The public translation service returned an empty response.')
  }

  return {
    translatedText,
    detectedLanguage: response.data?.[2] ?? sourceLanguage,
    provider: 'Google Translate',
  }
}

const demoTranslate = async ({ text, sourceLanguage, targetLanguage }) => {
  await new Promise((resolve) => setTimeout(resolve, 650))

  const detectedLanguage = sourceLanguage === 'auto' ? detectLanguage(text) : sourceLanguage

  if (detectedLanguage === targetLanguage) {
    return {
      translatedText: text,
      detectedLanguage,
      provider: 'Demo offline engine',
    }
  }

  const normalized = normalizePhrase(text)
  const directMatch = SAMPLE_TRANSLATIONS[targetLanguage]?.[normalized]
  if (directMatch) {
    return { translatedText: directMatch, detectedLanguage, provider: 'Demo offline engine' }
  }

  const translatedWords = text
    .split(/(\s+)/)
    .map((part) => {
      const key = part.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
      const replacement = WORD_TRANSLATIONS[targetLanguage]?.[key]
      return replacement ? part.replace(key, replacement) : part
    })
    .join('')

  const language = getLanguageByCode(targetLanguage)
  const translatedText =
    translatedWords === text
      ? `${language.nativeName} translation unavailable offline. Connect an API for this sentence.`
      : translatedWords

  return { translatedText, detectedLanguage, provider: 'Demo offline engine' }
}

const translateWithLibreTranslate = async ({ text, sourceLanguage, targetLanguage }) => {
  const response = await axios.post(API_URL, {
    q: text,
    source: sourceLanguage === 'auto' ? 'auto' : sourceLanguage,
    target: targetLanguage,
    format: 'text',
    api_key: API_KEY || undefined,
  })

  return {
    translatedText: response.data.translatedText,
    detectedLanguage:
      response.data.detectedLanguage?.language ?? (sourceLanguage === 'auto' ? 'auto' : sourceLanguage),
    provider: 'LibreTranslate',
  }
}

const translateWithCustomProvider = async ({ text, sourceLanguage, targetLanguage }) => {
  const response = await axios.post(
    API_URL,
    { text, sourceLanguage, targetLanguage },
    {
      headers: API_KEY ? { Authorization: `Bearer ${API_KEY}` } : undefined,
    },
  )

  return {
    translatedText:
      response.data.translatedText ?? response.data.translation ?? response.data.text ?? '',
    detectedLanguage: response.data.detectedLanguage ?? sourceLanguage,
    provider: response.data.provider ?? 'Configured API',
  }
}

export const translateText = async ({ text, sourceLanguage = 'auto', targetLanguage = 'en' }) => {
  const cleanText = text.trim()

  if (!cleanText) {
    throw new Error('Enter text before translating.')
  }

  if (!targetLanguage || targetLanguage === 'auto') {
    throw new Error('Choose a target language.')
  }

  try {
    if (PROVIDER === 'google') {
      try {
        return await translateWithGoogle({ text: cleanText, sourceLanguage, targetLanguage })
      } catch (googleError) {
        const fallback = await demoTranslate({ text: cleanText, sourceLanguage, targetLanguage })
        return {
          ...fallback,
          provider: `${fallback.provider} - online service unavailable`,
          error: googleError,
        }
      }
    }

    if (PROVIDER === 'demo') {
      return demoTranslate({ text: cleanText, sourceLanguage, targetLanguage })
    }

    if (!API_URL) {
      throw new Error(`Set VITE_TRANSLATION_API_URL for the ${PROVIDER} provider.`)
    }

    if (PROVIDER === 'libretranslate') {
      return translateWithLibreTranslate({ text: cleanText, sourceLanguage, targetLanguage })
    }

    return translateWithCustomProvider({ text: cleanText, sourceLanguage, targetLanguage })
  } catch (error) {
    const message =
      error.response?.data?.message ??
      error.response?.data?.error ??
      `Translation failed while contacting ${PROVIDER}.`
    throw new Error(message, { cause: error })
  }
}

export const describeLanguagePair = (sourceLanguage, targetLanguage, detectedLanguage) => {
  const source =
    sourceLanguage === 'auto'
      ? `Detected ${getLanguageName(detectedLanguage)}`
      : getLanguageName(sourceLanguage)

  return `${source} to ${getLanguageName(targetLanguage)}`
}
