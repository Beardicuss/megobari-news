'use client'
// src/components/sections/ArticlesSection.tsx
import type { Lang } from '@/types'
import { ARTICLES } from '@/lib/data'

interface Props { lang: Lang }

export default function ArticlesSection({ lang }: Props) {
  const t = (ka: string, en: string) => (lang === 'ka' ? ka : en)

  // Articles grid layout: [art-1] [art-2 featured] [art-3+art-4 stacked] [art-5]
  const [a1, a2, a3, a4, a5] = ARTICLES

  return (
    <div className="articles-section">
      <div className="container">
        {/* Section header */}
        <div className="section-header articles-section" style={{
          background: '#fff', borderRadius: 50,
          padding: '12px 12px 12px 28px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        }}>
          <h2 style={{ color: 'var(--red)', fontSize: 18, fontWeight: 800 }}>{t('სტატიები', 'Articles')}</h2>
          <button style={{
            width: 40, height: 40, borderRadius: '50%', background: 'var(--red)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, border: 'none', cursor: 'pointer',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 8h8M9 4l4 4-4 4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className="articles-grid">
          {/* Card 1 */}
          {a1 && (
            <div className="article-card">
              <div className="article-thumb">
                <div style={{ height: 130, background: a1.imageGradient ?? 'linear-gradient(135deg,#c8d4e8,#a8b8cc)' }} />
              </div>
              <div className="article-body">
                <span className={`article-cat ${a1.category.color}`}>{t(a1.category.name.ka, a1.category.name.en)}</span>
                <div className="article-title">{t(a1.title.ka, a1.title.en)}</div>
                <div className="article-date">{a1.date}</div>
              </div>
            </div>
          )}

          {/* Card 2 — featured tall, spans 2 rows */}
          {a2 && (
            <div className="article-card featured">
              <div className="article-thumb" style={{ height: 220 }}>
                <div style={{ height: 220, background: a2.imageGradient ?? 'linear-gradient(135deg,#1a3a4c,#0a1e2e)' }} />
              </div>
              <div className="article-body">
                <span className={`article-cat ${a2.category.color}`}>{t(a2.category.name.ka, a2.category.name.en)}</span>
                <div className="article-title" style={{ fontSize: 14 }}>{t(a2.title.ka, a2.title.en)}</div>
                <div className="article-date">{a2.date}</div>
              </div>
            </div>
          )}

          {/* Cards 3+4 stacked in same column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[a3, a4].filter(Boolean).map(a => a && (
              <div key={a.id} className="article-card">
                <div className="article-thumb">
                  <div style={{ height: 110, background: a.imageGradient ?? 'linear-gradient(135deg,#2a3a5c,#1a2942)' }} />
                </div>
                <div className="article-body">
                  <span className={`article-cat ${a.category.color}`}>{t(a.category.name.ka, a.category.name.en)}</span>
                  <div className="article-title">{t(a.title.ka, a.title.en)}</div>
                  <div className="article-date">{a.date}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Card 5 */}
          {a5 && (
            <div className="article-card">
              <div className="article-thumb">
                <div style={{ height: 130, background: a5.imageGradient ?? 'linear-gradient(135deg,#c8d4e8,#a8b8cc)' }} />
              </div>
              <div className="article-body">
                <span className={`article-cat ${a5.category.color}`}>{t(a5.category.name.ka, a5.category.name.en)}</span>
                <div className="article-title">{t(a5.title.ka, a5.title.en)}</div>
                <div className="article-date">{a5.date}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
