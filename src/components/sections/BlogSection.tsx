'use client'
// src/components/sections/BlogSection.tsx
import { useState, useEffect } from 'react'
import type { Lang } from '@/types'
import { BLOG_POSTS } from '@/lib/data'

interface Props { lang: Lang }

const DOT_COUNT = 5

export default function BlogSection({ lang }: Props) {
  const [activeDot, setActiveDot] = useState(0)
  const t = (ka: string, en: string) => (lang === 'ka' ? ka : en)

  useEffect(() => {
    const id = setInterval(() => setActiveDot(d => (d + 1) % DOT_COUNT), 1800)
    return () => clearInterval(id)
  }, [])

  const smallPosts  = BLOG_POSTS.filter(p => p.variant === 'small')
  const centerPost  = BLOG_POSTS.find(p => p.variant === 'center')
  const sideMain    = BLOG_POSTS.find(p => p.variant === 'side-main')
  const sideItems   = BLOG_POSTS.filter(p => p.variant === 'side-item')

  return (
    <div className="blog-section">
      <div className="container">
        {/* Section header */}
        <div className="section-header blog-section" style={{
          background: '#fff', border: '2px solid var(--navy)',
          borderRadius: 50, padding: '12px 12px 12px 28px',
        }}>
          <h2 style={{ color: 'var(--navy)', fontSize: 18, fontWeight: 800 }}>{t('ბლოგი', 'Blog')}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="dots">
              {Array.from({ length: DOT_COUNT }).map((_, i) => (
                <span key={i} className={activeDot === i ? 'active' : ''} />
              ))}
            </div>
            <button style={{
              width: 40, height: 40, borderRadius: '50%', background: 'var(--navy)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, border: 'none', cursor: 'pointer',
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 8h8M9 4l4 4-4 4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="blog-grid">
          {/* LEFT — 2 small cards */}
          <div className="blog-left">
            {smallPosts.map(p => (
              <div key={p.id} className="blog-card blog-card-small">
                <div className="thumb">
                  <div className="img-placeholder light" style={{ height: 88 }} />
                </div>
                <div className="body">
                  <div className="title">{t(p.title.ka, p.title.en)}</div>
                  <div className="meta">{t(p.category.name.ka, p.category.name.en)} · {p.date}</div>
                </div>
              </div>
            ))}
          </div>

          {/* CENTER — featured */}
          {centerPost && (
            <div className="blog-center" style={{ minHeight: 220 }}>
              <div style={{ height: '100%', minHeight: 220, background: centerPost.imageGradient }} />
              <div className="blog-center-overlay" />
              <div className="blog-center-body">
                <span className="cat">{t(centerPost.category.name.ka, centerPost.category.name.en)}</span>
                <div className="title" style={{ fontSize: 14, fontWeight: 800, color: '#fff', lineHeight: 1.4 }}>
                  {t(centerPost.title.ka, centerPost.title.en)}
                </div>
              </div>
            </div>
          )}

          {/* RIGHT */}
          <div className="blog-right">
            {sideMain && (
              <>
                <div className="blog-right-title">{t(sideMain.title.ka, sideMain.title.en)}</div>
                <div className="blog-right-meta">
                  <span className="cat">{t(sideMain.category.name.ka, sideMain.category.name.en)}</span>
                  <span className="date">{sideMain.date}</span>
                </div>
              </>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {sideItems.map((item, i) => (
                <div
                  key={item.id}
                  className="blog-right-item"
                  style={{ borderBottom: i < sideItems.length - 1 ? '1px solid var(--border)' : undefined }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--navy)', lineHeight: 1.4, marginBottom: 4 }}>
                    {t(item.title.ka, item.title.en)}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>
                    {t(item.category.name.ka, item.category.name.en)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
