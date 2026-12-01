
# lenkasilnaWeb

Personal portfolio built with Next.js (Pages Router), React, and TypeScript.

## Features

- One-page portfolio: hero, about, expertise, professional journey, talks, education, FAQ and contact
- Language switching (`cs`, `en`, `de`, `es`) with browser-language detection on `/`
- Light/dark theme toggle
- SEO metadata + JSON-LD
- Contact form for user inquiries

## Tech stack

- Next.js 16
- React 19
- TypeScript
- styled-components
- Form validation

## Requirements

- Node.js 20+
- pnpm

## Local development

1. Install dependencies:

 ```bash
 pnpm install
 ```

1. Start the development server:

 ```bash
 pnpm dev
 ```

1. Open `http://localhost:3000`.

## Scripts

- `pnpm dev` – development server
- `pnpm build` – production build
- `pnpm start` – run production build
- `pnpm lint` – ESLint
- `pnpm typecheck` – TypeScript check
- `pnpm test` – Playwright and axe tests (run `pnpm build` first; mail is disabled in tests)
- `pnpm check:links` – external links of a running server (`BASE_URL`)
- `pnpm lighthouse` – lab performance report of a running server (`BASE_URL`)

Before the first test run: `pnpm exec playwright install chromium firefox webkit`.

Tests run locally only; there is no CI workflow.

## Project structure

- `src/pages` – pages and app routes
- `src/components` – UI components (`Layout`, `NavBar`, `ContactForm`, `SEO`)
- `src/context` – `LanguageContext`, `ThemeContext`
- `src/localization` + `messages/` – translations
- `src/data/seo.json` – language-specific SEO content

## Notes

- The app version shown in the badge is taken automatically from `package.json` (`NEXT_PUBLIC_APP_VERSION` is set in `next.config.mjs`).
- URLs with a language prefix are never redirected. On `/` the order is: manually chosen language (`localStorage`) → `navigator.languages` → English.
- Personal Lab projects live in `src/components/home/labData.ts`; the section stays hidden until an approved `public` project is added.
- Configuration details for production integrations are intentionally omitted from this public README.
