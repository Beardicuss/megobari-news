// src/lib/data.ts
// Swap these arrays with real DB/CMS queries when ready.
import type { Article, VideoPost, BlogPost, Category } from '@/types'

// ─── CATEGORIES ────────────────────────────────────────────
export const CATEGORIES: Record<string, Category> = {
  politics: { id: 'politics', name: { ka: 'პოლიტიკა',    en: 'Politics'   }, color: 'red',  slug: 'politics' },
  tech:     { id: 'tech',     name: { ka: 'ტექნოლოგიები', en: 'Technology' }, color: 'blue', slug: 'tech'     },
  science:  { id: 'science',  name: { ka: 'მეცნიერება',  en: 'Science'    }, color: 'gold', slug: 'science'  },
  quizzes:  { id: 'quizzes',  name: { ka: 'ქვიზები',      en: 'Quizzes'   }, color: 'gold', slug: 'quizzes'  },
  sport:    { id: 'sport',    name: { ka: 'სპორტი',       en: 'Sport'      }, color: 'blue', slug: 'sport'    },
}

// ─── HERO ──────────────────────────────────────────────────
export const HERO_POST: Article = {
  id: 'hero-1',
  title: {
    ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში გარეული ქიმიკატების საქმეზე? - რა უნდა ვიცოდეთ',
    en: 'Could an international investigation be launched into chemicals mixed in water cannons? - What we need to know',
  },
  excerpt: {
    ka: 'რამდენად მოსალოდნელი ან შესაძლებელია 2024 წლის ნოემბერ-დეკემბერში თბილისში საპროტესტო აქციების მონაწილეების წინააღმდეგ გამოყენებული ქიმიური ტოქსინის დასადგენად...',
    en: 'How likely or possible is it to launch an independent international investigation to determine the chemical toxins used against protesters in Tbilisi in November-December 2024...',
  },
  category: CATEGORIES.politics,
  date: '30.01.2025',
  slug: 'water-cannon-chemicals',
  imageGradient: 'linear-gradient(135deg,#5c3a2a 0%,#3d2010 60%,#1a0a00 100%)',
}

export const HERO_SIDEBAR: Article[] = [
  {
    id: 'side-1',
    title: {
      ka: '"დიპ სტეიტი", რომელიც მართავს რუსეთს - მემკვიდრეობით მიღებული ქვეყანა',
      en: '"Deep State" running Russia — an inherited country',
    },
    category: CATEGORIES.politics,
    date: '10.12.2025',
    slug: 'deep-state-russia',
    imageGradient: 'linear-gradient(135deg,#1a3a4c,#0d2030)',
  },
  {
    id: 'side-2',
    title: {
      ka: 'ალიევი ითხოვს „დასავლეთ აზერბაიჯანელების სომხეთში დაბრუნებას"',
      en: 'Aliyev demands "return of Western Azerbaijanis to Armenia"',
    },
    category: CATEGORIES.politics,
    date: '12.12.2025',
    slug: 'aliyev-armenia',
    imageGradient: 'linear-gradient(135deg,#2a3a5c,#1a2535)',
  },
  {
    id: 'side-3',
    title: {
      ka: 'სუსის განცხადებით, აქციებზე Chlorobenzylidenemalononitrile გამოიყენეს',
      en: 'According to SSG, Chlorobenzylidenemalononitrile was used at protests',
    },
    category: CATEGORIES.politics,
    date: '19.12.2025',
    slug: 'ssg-chemical',
    imageGradient: 'linear-gradient(135deg,#1a3a2a,#0a2018)',
  },
]

// ─── VIDEOS ────────────────────────────────────────────────
export const VIDEOS: VideoPost[] = [
  {
    id: 'vid-1',
    title: { ka: 'ფოტოგრაფები საავტორო უფლებების დაცვის ორგანიზ. უჩივიან', en: 'Photographers sue copyright protection organizations' },
    category: CATEGORIES.tech,
    date: '30.01.2025',
    slug: 'photographers-copyright',
    thumbnailGradient: 'linear-gradient(175deg,#3a5068 0%,#1a2535 100%)',
  },
  {
    id: 'vid-2',
    title: { ka: 'ნეტფლიქსმა ვორნერსბრაზერსის ფილმები შეიძინა ჰარი პოტერი და სხ.', en: 'Netflix acquired Warner Bros films including Harry Potter' },
    category: CATEGORIES.science,
    date: '30.01.2025',
    slug: 'netflix-warner',
    thumbnailGradient: 'linear-gradient(175deg,#8b1a1a 0%,#3a0808 100%)',
  },
  {
    id: 'vid-3',
    title: { ka: 'წყლის ჭავშლი მომაკვდინებელი ნივთიერება კამიტი აღმოაჩინეს', en: 'Deadly substance kamite found in water cannons' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'water-cannon-kamite',
    thumbnailGradient: 'linear-gradient(175deg,#5a3820 0%,#1a0a00 100%)',
  },
]

// ─── BLOG POSTS ────────────────────────────────────────────
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-small-1',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში გარეული ქიმიკატების საქმეზე?', en: 'Could an international investigation be launched?' },
    category: CATEGORIES.tech,
    date: '30.01.2025',
    slug: 'blog-small-1',
    imageGradient: 'linear-gradient(135deg,#c8d4e8,#a8b8cc)',
    variant: 'small',
  },
  {
    id: 'blog-small-2',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში გარეული ქიმიკატების საქმეზე?', en: 'Could an international investigation be launched?' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'blog-small-2',
    imageGradient: 'linear-gradient(135deg,#c8d4e8,#a8b8cc)',
    variant: 'small',
  },
  {
    id: 'blog-center',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში გარეული ქიმიკატების საქმეზე?', en: 'Could an international investigation be launched?' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'blog-center',
    imageGradient: 'linear-gradient(135deg,#c00 0%,#900 100%)',
    variant: 'center',
  },
  {
    id: 'blog-side-main',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში გარეული ქიმიკატების საქმეზე? - რა უნდა ვიცოდეთ', en: 'Could an international investigation be launched into chemicals mixed in water cannons? - What we need to know' },
    category: CATEGORIES.tech,
    date: '30.01.2025',
    slug: 'blog-side-main',
    variant: 'side-main',
  },
  {
    id: 'blog-side-1',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში...', en: 'Could an international investigation...' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'blog-side-1',
    variant: 'side-item',
  },
  {
    id: 'blog-side-2',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში...', en: 'Could an international investigation...' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'blog-side-2',
    variant: 'side-item',
  },
  {
    id: 'blog-side-3',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში...', en: 'Could an international investigation...' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'blog-side-3',
    variant: 'side-item',
  },
]

// ─── ARTICLES ──────────────────────────────────────────────
export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში გარეული ქიმიკატების საქმეზე?', en: 'Could an international investigation be launched?' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'art-1',
    imageGradient: 'linear-gradient(135deg,#c8d4e8,#a8b8cc)',
  },
  {
    id: 'art-2',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში გარეული ქიმიკატების საქმეზე? - რა უნდა ვიცოდეთ', en: 'Could an international investigation be launched? - What we need to know' },
    category: CATEGORIES.quizzes,
    date: '30.01.2025',
    slug: 'art-2',
    featured: true,
    imageGradient: 'linear-gradient(135deg,#1a3a4c,#0a1e2e)',
  },
  {
    id: 'art-3',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება...', en: 'Could an international investigation...' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'art-3',
    imageGradient: 'linear-gradient(135deg,#2a1818,#4a1010)',
  },
  {
    id: 'art-4',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება...', en: 'Could an international investigation...' },
    category: CATEGORIES.tech,
    date: '30.01.2025',
    slug: 'art-4',
    imageGradient: 'linear-gradient(135deg,#c00 0%,#900 100%)',
  },
  {
    id: 'art-5',
    title: { ka: 'შეიძლება საერთაშორისო გამოძიების დაწყება წყლის ჭავლში...', en: 'Could an international investigation...' },
    category: CATEGORIES.politics,
    date: '30.01.2025',
    slug: 'art-5',
    imageGradient: 'linear-gradient(135deg,#c8d4e8,#a8b8cc)',
  },
]

// ─── FOOTER NAV LINKS ──────────────────────────────────────
export const FOOTER_LINKS: Array<{ ka: string; en: string; href: string; color?: string }> = [
  { ka: 'სიახლეები',   en: 'News',       href: '/news' },
  { ka: 'ვიდეო',       en: 'Video',      href: '/video' },
  { ka: 'ბლოგი',       en: 'Blog',       href: '/blog' },
  { ka: 'სტატიები',    en: 'Articles',   href: '/articles' },
  { ka: 'პოლიტიკა',    en: 'Politics',   href: '/politics' },
  { ka: 'ტექნოლოგიები', en: 'Technology', href: '/tech' },
  { ka: 'სპორტი',      en: 'Sport',      href: '/sport' },
  { ka: 'მეცნიერება',  en: 'Science',    href: '/science' },
  { ka: 'ჩვენ შესახებ', en: 'About Us',  href: '/about' },
  { ka: 'პეტიცია',     en: 'Petition',   href: '/petition',  color: '#cc2222' },
  { ka: 'დონაცია',     en: 'Donation',   href: '/donation',  color: '#b8963e' },
]
