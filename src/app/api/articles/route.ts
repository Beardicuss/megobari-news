// src/app/api/articles/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { ARTICLES } from '@/lib/data'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const category = searchParams.get('category')
  const page     = Math.max(1, parseInt(searchParams.get('page')  ?? '1', 10))
  const limit    = Math.min(50, parseInt(searchParams.get('limit') ?? '10', 10))

  let items = [...ARTICLES]
  if (category) items = items.filter(a => a.category.slug === category)

  const total = items.length
  const pages = Math.ceil(total / limit)
  const data  = items.slice((page - 1) * limit, page * limit)

  return NextResponse.json({ data, meta: { total, page, limit, pages } })
}
