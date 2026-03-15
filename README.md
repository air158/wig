# WIG - Virtual Wig Try-On Platform

A premium wig e-commerce platform with AI-powered virtual try-on, built with Next.js 16.

## Features

- **Virtual Try-On** — Upload a photo or take a selfie, AI generates a preview of the wig on you
- **Wig Gallery** — Browse and filter the full collection with categories and pricing
- **Multi-language** — English, Chinese (中文), and Māori (te reo Māori)
- **Admin Dashboard** — Manage wig listings, upload images, and view analytics
- **Analytics** — Track page views, try-on events, and purchase clicks

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | PostgreSQL via Neon (serverless) |
| ORM | Drizzle ORM |
| Auth | NextAuth v5 |
| File Storage | Vercel Blob |
| i18n | next-intl |
| Animation | Framer Motion |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 18+
- A [Neon](https://neon.tech) PostgreSQL database
- A [Vercel Blob](https://vercel.com/storage/blob) store
- An AI provider API key for virtual try-on (see `src/lib/ai/provider.ts`)

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file:

```env
# Database
DATABASE_URL=postgresql://...

# Auth
AUTH_SECRET=your-secret-here

# Vercel Blob
BLOB_READ_WRITE_TOKEN=your-token-here

# AI Provider (for virtual try-on)
AI_API_KEY=your-key-here
```

### Database Setup

```bash
npx drizzle-kit push
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx          # Home page
│   │   ├── wigs/             # Wig gallery & detail
│   │   ├── try-on/           # Virtual try-on page
│   │   └── admin/            # Admin dashboard
│   └── api/
│       ├── admin/            # Admin CRUD APIs
│       ├── try-on/           # AI try-on API
│       └── analytics/        # Analytics event API
├── components/
│   ├── layout/               # Header, Footer, LanguageSwitcher
│   ├── wigs/                 # WigCard, WigGrid
│   └── try-on/               # ImageUpload, CameraCapture, TryOnResult
├── lib/
│   ├── db/                   # Drizzle schema & client
│   ├── ai/                   # AI provider abstraction
│   ├── auth.ts               # NextAuth config
│   └── analytics.ts          # Analytics helpers
├── i18n/                     # next-intl routing & config
└── middleware.ts              # i18n routing middleware
messages/
├── en.json                   # English
├── zh.json                   # Chinese
└── mi.json                   # Māori
```

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Set all environment variables in your Vercel project settings, then deploy.

## License

MIT
