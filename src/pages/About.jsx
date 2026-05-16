import {
  Cloud,
  Database,
  FileText,
  Globe2,
  Image,
  MessageCircle,
  ShieldCheck,
  WandSparkles,
} from 'lucide-react'
import { PageShell } from '../components/layout/PageShell'
import { Badge } from '../components/ui/Badge'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'

const stack = [
  'React + Vite',
  'JavaScript',
  'Tailwind CSS',
  'shadcn/ui-style primitives',
  'Framer Motion',
  'Zustand persistence',
  'React Router DOM',
  'Axios service layer',
]

const future = [
  { label: 'User login', icon: ShieldCheck },
  { label: 'Cloud sync', icon: Cloud },
  { label: 'PDF translation', icon: FileText },
  { label: 'Image OCR translation', icon: Image },
  { label: 'Chrome extension', icon: Globe2 },
  { label: 'Real-time conversation translator', icon: MessageCircle },
  { label: 'Team workspace for companies', icon: Database },
  { label: 'AI grammar correction and tone changer', icon: WandSparkles },
]

export const About = () => (
  <PageShell
    eyebrow="Company project"
    title="About LinguaBridge AI"
    description="A local-first multilingual translation product designed as a realistic internship-grade frontend project."
  >
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
      <section className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Problem statement</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-7 text-[var(--muted-foreground)]">
            <p>
              Students, travelers, businesses, and customer-support teams often need fast translation
              across repeated scenarios, but scattered tools make it hard to save useful phrases,
              reuse prior translations, and understand usage patterns.
            </p>
            <p>
              LinguaBridge AI brings translation, speech input, speech output, phrasebooks, history,
              favorites, and analytics into one product-style workspace.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Real-world use case</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            {[
              'A student prepares interview answers in English and Hindi.',
              'A traveler saves emergency and hotel phrases before a trip.',
              'A business team translates client follow-up messages.',
              'A support agent keeps reusable responses tagged by topic.',
            ].map((item) => (
              <div key={item} className="rounded-lg bg-[var(--muted)] p-4 text-sm leading-6">
                {item}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <aside className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Tech stack</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Future improvements</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {future.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-center gap-3 text-sm">
                  <span className="rounded-lg bg-[var(--muted)] p-2 text-[var(--primary)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{item.label}</span>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </aside>
    </div>
  </PageShell>
)
