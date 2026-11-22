# Web Portfolio — Achmal Farhan Ashidiqy

Personal portfolio website built with **Next.js App Router**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack

- [Next.js 15](https://nextjs.org/) — React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) — Type safety
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first styling

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
src/
├── app/           # Next.js App Router pages & layout
├── components/    # React components (layout, sections, ui, providers)
├── data/          # Static data / content files
├── hooks/         # Custom React hooks
├── lib/           # Utilities & constants
└── types/         # TypeScript type definitions
```

## Environment Variables & Web3Forms Contact Form Setup

The portfolio integrates with [Web3Forms](https://web3forms.com) for real asynchronous email delivery directly from the contact form.

### Owner Configuration Steps:

1. Create or sign in to your account at [https://web3forms.com](https://web3forms.com).
2. Obtain your free **Access Key**.
3. Create or update `.env.local` in the project root:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_actual_access_key_here
   ```
4. Restart the development server:
   ```bash
   npm run dev
   ```
5. For deployment (Vercel, Cloudflare, Netlify, etc.), add the same environment variable `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the project's Environment Variables settings.

> **Note:** If `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is not configured, the contact form will display an elegant inline notice advising the visitor to contact you directly at `achmalfarhan@gmail.com`.

## Public Assets

- `public/images/` — Profile picture, project screenshots, activity photos
- `public/documents/` — Downloadable CV (PDF)

## Status

> 🚧 Under construction
