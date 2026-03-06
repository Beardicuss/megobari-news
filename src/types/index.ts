// src/types/index.ts

export type Lang = 'ka' | 'en'

export interface BilingualText {
  ka: string
  en: string
}

export type CategoryColor = 'red' | 'gold' | 'blue'

export interface Category {
  id: string
  name: BilingualText
  color: CategoryColor
  slug: string
}

export interface Article {
  id: string
  title: BilingualText
  excerpt?: BilingualText
  category: Category
  date: string
  slug: string
  imageGradient?: string
  featured?: boolean
}

export interface VideoPost {
  id: string
  title: BilingualText
  category: Category
  date: string
  slug: string
  thumbnailGradient: string
}

export interface BlogPost {
  id: string
  title: BilingualText
  category: Category
  date: string
  slug: string
  imageGradient?: string
  /** 'small' = left col card | 'center' = big featured | 'side-main' = right header | 'side-item' = right list */
  variant: 'small' | 'center' | 'side-main' | 'side-item'
}

/** Unified search result shape */
export interface SearchResults {
  query: string
  articles: Article[]
  videos: VideoPost[]
  posts: BlogPost[]
  total: number
}

/** Generic paginated response wrapper */
export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    pages: number
  }
}
