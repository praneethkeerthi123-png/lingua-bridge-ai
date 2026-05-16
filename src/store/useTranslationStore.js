import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { createId } from '../utils/formatters'

const todayKey = () => new Date().toISOString().slice(0, 10)

const buildRecord = (payload) => ({
  id: createId(),
  inputText: payload.inputText,
  translatedText: payload.translatedText,
  sourceLanguage: payload.sourceLanguage,
  targetLanguage: payload.targetLanguage,
  detectedLanguage: payload.detectedLanguage,
  provider: payload.provider,
  createdAt: new Date().toISOString(),
})

export const useTranslationStore = create(
  persist(
    (set, get) => ({
      history: [],
      favorites: [],
      theme: 'light',
      draft: null,
      analytics: {
        totalTranslations: 0,
        languageUsage: {},
        dailyUsage: {},
      },

      setTheme: (theme) => set({ theme }),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),

      setDraft: (draft) => set({ draft }),

      clearDraft: () => set({ draft: null }),

      addTranslation: (payload) => {
        const record = buildRecord(payload)
        const day = todayKey()

        set((state) => ({
          history: [record, ...state.history.filter((item) => item.id !== record.id)].slice(0, 50),
          analytics: {
            totalTranslations: state.analytics.totalTranslations + 1,
            languageUsage: {
              ...state.analytics.languageUsage,
              [record.targetLanguage]: (state.analytics.languageUsage[record.targetLanguage] ?? 0) + 1,
            },
            dailyUsage: {
              ...state.analytics.dailyUsage,
              [day]: (state.analytics.dailyUsage[day] ?? 0) + 1,
            },
          },
        }))

        return record
      },

      removeHistoryItem: (id) =>
        set((state) => ({
          history: state.history.filter((item) => item.id !== id),
        })),

      clearHistory: () => set({ history: [] }),

      addFavorite: (translation, tags = []) => {
        const alreadySaved = get().favorites.some(
          (favorite) =>
            favorite.inputText === translation.inputText &&
            favorite.translatedText === translation.translatedText &&
            favorite.targetLanguage === translation.targetLanguage,
        )

        if (alreadySaved) {
          return null
        }

        const favorite = {
          ...translation,
          id: createId(),
          tags,
          savedAt: new Date().toISOString(),
        }

        set((state) => ({
          favorites: [favorite, ...state.favorites],
        }))

        return favorite
      },

      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((item) => item.id !== id),
        })),

      clearFavorites: () => set({ favorites: [] }),
    }),
    {
      name: 'lingua-bridge-ai-storage',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)
