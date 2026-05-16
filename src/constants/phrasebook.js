export const PHRASE_CATEGORIES = [
  {
    id: 'travel',
    name: 'Travel',
    accent: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-200',
    phrases: [
      'Where is the nearest train station?',
      'I need help with my booking.',
      'How much does this ticket cost?',
      'Can you recommend a local restaurant?',
      'Please take me to this address.',
    ],
  },
  {
    id: 'interview',
    name: 'Interview',
    accent: 'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-200',
    phrases: [
      'Thank you for giving me this opportunity.',
      'I have experience working with cross-functional teams.',
      'Could you explain the next steps in the process?',
      'I am excited to learn and contribute.',
      'My strongest skill is problem solving.',
    ],
  },
  {
    id: 'college',
    name: 'College',
    accent: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-200',
    phrases: [
      'Can you help me understand this assignment?',
      'Where is the computer lab?',
      'I would like to meet the professor.',
      'When is the project submission deadline?',
      'Can I join this study group?',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    accent: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-200',
    phrases: [
      'Let us schedule a meeting for tomorrow.',
      'Please share the project requirements.',
      'We will send the proposal by email.',
      'Can we discuss the pricing details?',
      'Our support team will follow up shortly.',
    ],
  },
  {
    id: 'emergency',
    name: 'Emergency',
    accent: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-200',
    phrases: [
      'I need medical help immediately.',
      'Please call the police.',
      'I lost my passport.',
      'Where is the nearest hospital?',
      'I need to contact my embassy.',
    ],
  },
]

export const ALL_PHRASES = PHRASE_CATEGORIES.flatMap((category) =>
  category.phrases.map((phrase) => ({ phrase, category: category.name, categoryId: category.id })),
)
