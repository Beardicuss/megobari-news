# News Megobari — Next.js Application

Georgian bilingual news platform, faithfully converted from the HTML mockup to a production-ready Next.js scaffold.

---

## Requirements

- **Node.js** ≥ 18.17.0
- **npm** ≥ 9.x (comes with Node.js 18)

---

## Tech Stack

| Layer     | Technology              |
|-----------|------------------------|
| Frontend  | Next.js 14 (App Router) |
| Language  | TypeScript 5           |
| UI        | React 18               |
| Styling   | Pure CSS (`globals.css`) — zero Tailwind, zero CSS-in-JS |
| Backend   | Next.js API Routes     |
| Data      | Mock data in `src/lib/data.ts` (swap for DB/CMS) |
| Font      | Noto Sans Georgian (Google Fonts) |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# Open http://localhost:3000
```

Other commands:
```bash
npm run build      # Production build
npm run start      # Run production build
npm run lint       # ESLint check
npm run type-check # TypeScript check (no emit)
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx                  # Root layout, dark-mode flash prevention
│   ├── page.tsx                    # Home page (assembles all sections)
│   └── api/
│       ├── articles/route.ts       # GET /api/articles?category=&page=&limit=
│       ├── videos/route.ts         # GET /api/videos?page=&limit=
│       ├── posts/route.ts          # GET /api/posts?page=&limit=
│       └── search/route.ts         # GET /api/search?q=
├── components/
│   ├── layout/
│   │   ├── Header.tsx              # Sticky transparent header, search, lang/dark toggles
│   │   └── Footer.tsx              # Navy card footer, social icons, pages list
│   └── sections/
│       ├── HeroSection.tsx         # Main hero + sidebar articles
│       ├── CtaRow.tsx              # Petition + Donation CTA buttons
│       ├── VideoSection.tsx        # 3 portrait video cards + arrow nav
│       ├── BlogSection.tsx         # Blog grid + dot carousel
│       └── ArticlesSection.tsx     # 5-column article grid with featured card
├── lib/
│   ├── data.ts                     # All mock data (articles, videos, posts, categories)
│   ├── logo.ts                     # Base64 logo (embedded, no external hosting needed)
│   ├── useLang.ts                  # Language toggle hook (ka/en)
│   └── useDark.ts                  # Dark mode hook (persisted to localStorage)
├── types/
│   └── index.ts                    # TypeScript interfaces (Article, VideoPost, BlogPost, etc.)
└── styles/
    └── globals.css                 # Complete CSS — faithful port of HTML design system
```

---

## Features

### UI / Design
- ✅ **Transparent sticky header** — floats over page content, no background
- ✅ **Glass nav pill** — `rgba(212,227,254,.77)` + `backdrop-filter: blur(4.9px)`
- ✅ **Glass icon buttons** — same glass token, visible at rest
- ✅ **Search** — icon pinned LEFT, form expands LEFT on hover/focus (CSS only)
- ✅ **Language toggle** — 2-card flip animation (ა ↔ A)
- ✅ **Dark mode toggle** — moon/sun icon swap, midnight blue gradient theme
- ✅ **Hero section** — dark gradient card + 3-item sidebar
- ✅ **CTA buttons** — Petition (red) + Donation (gold) with arrow icons
- ✅ **Video section** — navy card with 3 portrait cards + arrow nav pills
- ✅ **Blog section** — 2 small | featured center | right column with dot carousel
- ✅ **Articles section** — 5-col grid with featured tall card (grid-row: span 2)
- ✅ **Footer** — navy card, 3-col (logo | socials | pages), copyright
- ✅ **Social icons** — uiverse.io wilsondesouza fill-up animation (FB, IG, YT, TikTok)
- ✅ **Mobile responsive** — burger menu + nav drawer, breakpoints at 1024/768/480px

### Bilingual (ka/en)
- ✅ Georgian (ka) / English (en) toggle via `useLang` hook
- ✅ All 57 bilingual text nodes converted to `t(ka, en)` helper
- ✅ Search placeholder updates with language

### Dark Mode
- ✅ Midnight blue gradient: `#0d1b3e → #0a1628 → #060e1e`
- ✅ All glass elements, cards, CTA, footer adapted
- ✅ Flash prevention script in `layout.tsx`
- ✅ Persisted to `localStorage`

### API Routes
| Endpoint | Method | Query Params | Description |
|----------|--------|-------------|-------------|
| `/api/articles` | GET | `category`, `page`, `limit` | Paginated articles, filterable by category slug |
| `/api/videos` | GET | `page`, `limit` | Paginated video posts |
| `/api/posts` | GET | `page`, `limit` | Paginated blog posts |
| `/api/search` | GET | `q` | Full-text search across articles, videos, posts |

---

## Design System

### Glass Morphism Token
```css
background: rgba(212,227,254,.77);
backdrop-filter: blur(4.9px);
-webkit-backdrop-filter: blur(4.9px);
border: 1px solid rgba(255,255,255,.55);
box-shadow: 0 4px 30px rgba(0,0,0,.1);
```

### Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--navy` | `#1a2942` | Primary brand color |
| `--red` | `#8B1A1A` | Politics category, CTA |
| `--gold` | `#b8963e` | Video header, Donation |
| `--bg` | `#f2f3f5` | Page background |
| `--muted` | `#6b7280` | Secondary text |

### Dark Palette
| Element | Value |
|---------|-------|
| Body background | `linear-gradient(160deg,#0d1b3e,#0a1628,#060e1e)` |
| Header | `transparent` |
| Cards | `rgba(13,27,62,.65)` |
| Text primary | `#e8f0ff` |
| Text muted | `#8bafd4` |

---

## Next Steps (Roadmap)

- [ ] Add `[slug]` dynamic routes for article/video/post detail pages
- [ ] Connect to a real CMS (Strapi, Contentful, Sanity) or PostgreSQL + Drizzle ORM
- [ ] Add RSS scraper as a scheduled API route (`/api/scrape`)
- [ ] Add OpenGraph metadata per article page
- [ ] Add image optimization with `next/image` once real images are available
- [ ] Deploy to Vercel (`vercel deploy`)

---

## Notes

- All images are gradient placeholders — replace with real images and `next/image` when ready
- The logo is embedded as base64 in `src/lib/logo.ts` — swap with a `/public/logo.png` and `<Image>` component in production
- Mock data lives in `src/lib/data.ts` — each array is a direct drop-in replacement point for DB queries
