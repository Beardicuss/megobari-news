// src/app/api/videos/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { VIDEOS } from '@/lib/data'

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const page  = Math.max(1, parseInt(searchParams.get('page')  ?? '1', 10))
  const limit = Math.min(50, parseInt(searchParams.get('limit') ?? '10', 10))

  const total = VIDEOS.length
  const pages = Math.ceil(total / limit)
  const data  = VIDEOS.slice((page - 1) * limit, page * limit)

  return NextResponse.json({ data, meta: { total, page, limit, pages } })
}
