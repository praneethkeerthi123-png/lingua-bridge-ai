import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { ToastProvider } from './components/ui/Toast'
import { useTranslationStore } from './store/useTranslationStore'

const Home = lazy(() => import('./pages/Home').then((module) => ({ default: module.Home })))
const Translator = lazy(() =>
  import('./pages/Translator').then((module) => ({ default: module.Translator })),
)
const VoiceTranslator = lazy(() =>
  import('./pages/VoiceTranslator').then((module) => ({ default: module.VoiceTranslator })),
)
const Phrasebook = lazy(() =>
  import('./pages/Phrasebook').then((module) => ({ default: module.Phrasebook })),
)
const History = lazy(() => import('./pages/History').then((module) => ({ default: module.History })))
const Favorites = lazy(() =>
  import('./pages/Favorites').then((module) => ({ default: module.Favorites })),
)
const Analytics = lazy(() =>
  import('./pages/Analytics').then((module) => ({ default: module.Analytics })),
)
const About = lazy(() => import('./pages/About').then((module) => ({ default: module.About })))

const PageLoader = () => (
  <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div className="h-8 w-64 animate-pulse rounded-lg bg-[var(--muted)]" />
    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <div className="h-56 animate-pulse rounded-lg bg-[var(--muted)]" />
      <div className="h-56 animate-pulse rounded-lg bg-[var(--muted)]" />
    </div>
  </div>
)

const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<Home />} />
      <Route path="translator" element={<Translator />} />
      <Route path="voice" element={<VoiceTranslator />} />
      <Route path="phrasebook" element={<Phrasebook />} />
      <Route path="history" element={<History />} />
      <Route path="favorites" element={<Favorites />} />
      <Route path="analytics" element={<Analytics />} />
      <Route path="about" element={<About />} />
    </Route>
  </Routes>
)

function App() {
  const theme = useTranslationStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <ToastProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <AppRoutes />
        </Suspense>
      </BrowserRouter>
    </ToastProvider>
  )
}

export default App
