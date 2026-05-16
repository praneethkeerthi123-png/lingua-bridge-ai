import { Moon, Sun } from 'lucide-react'
import { Button } from '../ui/Button'
import { useTranslationStore } from '../../store/useTranslationStore'

export const ThemeToggle = () => {
  const theme = useTranslationStore((state) => state.theme)
  const toggleTheme = useTranslationStore((state) => state.toggleTheme)

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  )
}
