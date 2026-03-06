// src/app/api/search/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { ARTICLES, VIDEOS, BLOG_POSTS } from '@/lib/data'

function matches(text: string, q: string) {
  return text.toLowerCase().includes(q.toLowerCase())
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim() ?? ''

  if (!q) {
    return NextResponse.json({ query: '', articles: [], videos: [], posts: [], total: 0 })
  }

  const articles = ARTICLES.filter(a =>
    matches(a.title.ka, q) || matches(a.title.en, q) ||
    matches(a.category.name.ka, q) || matches(a.category.name.en, q)
  )
  const videos = VIDEOS.filter(v =>
    matches(v.title.ka, q) || matches(v.title.en, q)
  )
  const posts = BLOG_POSTS.filter(p =>
    matches(p.title.ka, q) || matches(p.title.en, q)
  )

  return NextResponse.json({
    query: q,
    articles,
    videos,
    posts,
    total: articles.length + videos.length + posts.length,
  })
}
