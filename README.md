# LinguaBridge AI

LinguaBridge AI is a production-style multilingual translator platform for students, travelers, businesses, and customer-support teams. It combines text translation, voice input, text-to-speech playback, local offline history, saved phrase favorites, smart phrasebook flows, and usage analytics in one modern React dashboard.

## Problem Statement

People who translate repeatedly across study, travel, business, and support workflows often lose useful phrases, repeat the same translations, and lack visibility into the languages they use most. LinguaBridge AI solves this with a local-first translator workspace that saves the latest activity, supports reusable phrases, and is ready for a real translation API.

## Real-World Use Cases

- Students translate assignments, interview answers, and college communication.
- Travelers save hotel, transport, emergency, and local conversation phrases.
- Businesses translate proposals, meeting notes, and client follow-ups.
- Customer-support teams reuse tagged multilingual responses.

## Features

- Text translation workspace with 20 languages, auto-detect, swap, copy, clear, character count, loading skeletons, and error handling.
- Voice translator using Web Speech API for speech-to-text and SpeechSynthesis API for text-to-speech.
- Translation history with the latest 50 translations saved in localStorage.
- History search, language filtering, reuse, single delete, and clear all.
- Favorites with tags such as travel, college, business, and interview.
- Favorite search, tag filtering, reuse, and removal.
- Smart phrasebook for Travel, Interview, College, Business, and Emergency phrases.
- One-click phrase translation that also saves to history.
- Analytics dashboard with total translations, most used language, favorites count, history count, and charts.
- Home, Translator, Voice Translator, Phrasebook, History, Favorites, Analytics Dashboard, and About pages.
- Responsive SaaS dashboard UI with dark and light modes.
- Toast notifications, empty states, validation, accessible labels, reusable components, and route-level code splitting.
- Netlify-ready build config with SPA redirects.
- Supabase/Firebase-ready architecture through a clear service/store separation.

## Tech Stack

- React + Vite
- JavaScript
- Tailwind CSS
- shadcn/ui-style reusable primitives
- Framer Motion
- Zustand
- React Router DOM
- Axios
- localStorage persistence
- Web Speech API
- SpeechSynthesis API
- Recharts
- ESLint + Prettier
- Netlify

## Folder Structure

```text
lingua-bridge-ai/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── constants/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── utils/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .prettierrc
├── eslint.config.js
├── netlify.toml
├── package.json
└── vite.config.js
```

## API Setup Using `.env`

The app works immediately with the built-in demo offline translation engine. To connect a real translation service, create a `.env` file from `.env.example`.

```bash
cp .env.example .env
```

Default no-key online translation mode:

```env
VITE_TRANSLATION_PROVIDER=google
VITE_TRANSLATION_API_URL=
VITE_TRANSLATION_API_KEY=
```

Offline demo mode:

```env
VITE_TRANSLATION_PROVIDER=demo
VITE_TRANSLATION_API_URL=
VITE_TRANSLATION_API_KEY=
```

LibreTranslate-style setup:

```env
VITE_TRANSLATION_PROVIDER=libretranslate
VITE_TRANSLATION_API_URL=https://your-libretranslate-instance.com/translate
VITE_TRANSLATION_API_KEY=your_api_key
```

Custom provider setup:

```env
VITE_TRANSLATION_PROVIDER=custom
VITE_TRANSLATION_API_URL=https://your-api.com/translate
VITE_TRANSLATION_API_KEY=your_api_key
```

The custom API should return one of these fields:

```json
{
  "translatedText": "Translated result",
  "detectedLanguage": "en",
  "provider": "Your API"
}
```

## How To Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

Format the codebase:

```bash
npm run format
```

## Netlify Deployment Steps

1. Push the project to GitHub.
2. Open Netlify and choose **Add new site**.
3. Select **Import an existing project**.
4. Connect the GitHub repository.
5. Set build command to:

```bash
npm run build
```

6. Set publish directory to:

```bash
dist
```

7. Add environment variables in Netlify under **Site configuration > Environment variables**.
8. Deploy the site.

The included `netlify.toml` handles React Router SPA redirects.

## Future Improvements

- User login
- Cloud sync
- PDF translation
- Image OCR translation
- Chrome extension
- Real-time conversation translator
- Team workspace for companies
- Admin dashboard
- AI grammar correction
- AI tone changer

## Screenshots Placeholder

Add screenshots after running the app locally:

- Home/Landing page
- Translator workspace
- Voice translator
- Phrasebook
- History
- Favorites
- Analytics dashboard
- Dark mode
