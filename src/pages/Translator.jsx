import { TranslationWorkspace } from '../components/TranslationWorkspace'
import { PageShell } from '../components/layout/PageShell'

export const Translator = () => (
  <PageShell
    eyebrow="Workspace"
    title="Translate across 20 languages"
    description="Auto-detect source text, switch language pairs, save high-value phrases, and keep a local translation trail."
  >
    <TranslationWorkspace />
  </PageShell>
)
