# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

No test suite is configured.

## Architecture

This is a **Next.js 15 App Router** multilingual corporate website for B&B Global (logistics/customs brokerage).

### Routing & Localization

All user-facing pages live under `src/app/(lang)/[lang]/` where `[lang]` is `es`, `en`, or `por`. The middleware (`src/middleware.ts`) redirects bare paths (e.g., `/services`) to the default language (`/es/services`). The root `page.tsx` redirects to `/es`.

Language state is managed via `src/contexts/LangContext.tsx` and provided to components through `src/components/LangWrapper.tsx`. All UI strings come from JSON files in `src/lang/` (e.g., `home.json`, `services.json`) — each JSON file contains keys for all three languages.

### Component Structure

Components in `src/components/` mirror the page structure (Home/, NavBar/, Footer/, Contact/, Locations/, Services/, etc.). Data/content is separated into `src/utils/` (e.g., carousel slides in `utils/home.ts`, service definitions in `utils/services.ts`). TypeScript types are in `src/types/`.

### API Routes

Three email API routes under `src/app/api/`:
- `envioMail/` — general contact form
- `contactEmail/` — service inquiry with file attachment
- `EnvioCV/` — CV/job application submission

All use **Nodemailer** with Outlook SMTP. Required env vars: `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO`, `INFO_EMAIL_TO`.

### Key Dependencies

- **MUI 7** — primary UI component library; theme defined in `src/ui/theme.ts` (primary: `#012857`)
- **Framer Motion** — animations
- **Embla Carousel** — home page carousel with autoplay
- **React Leaflet** — interactive map on the locations page
- **TypeScript** — strict mode enabled; path alias `@/*` maps to `./src/*`

### Build Notes

- `next.config.ts` sets `output: 'standalone'` (container-friendly) and `images.unoptimized: true`
- TypeScript build errors and ESLint errors are ignored during builds (`ignoreBuildErrors`, `ignoreDuringBuilds`)
