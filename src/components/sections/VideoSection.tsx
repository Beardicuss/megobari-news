'use client'
// src/components/sections/VideoSection.tsx
import type { Lang } from '@/types'
import { VIDEOS } from '@/lib/data'

interface Props { lang: Lang }

export default function VideoSection({ lang }: Props) {
  const t = (ka: string, en: string) => (lang === 'ka' ? ka : en)

  return (
    <>
      {/* Header pill */}
      <div style={{ padding: '20px 20px 0', background: 'transparent' }}>
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'var(--navy)', borderRadius: 50, padding: '13px 13px 13px 28px',
            marginBottom: 16,
          }}>
            <h2 style={{ color: 'var(--gold)', fontSize: 18, fontWeight: 800 }}>{t('ვიდეო', 'Video')}</h2>
            <button style={{
              width: 44, height: 44, borderRadius: '50%', background: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, border: 'none', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,.15)',
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 8h8M9 4l4 4-4 4" stroke="#1a2942" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Navy card with video grid */}
      <div style={{ background: 'transparent', padding: '0 20px 28px' }}>
        <div style={{ background: 'var(--navy)', borderRadius: 20, padding: 28, maxWidth: 1240, margin: '0 auto' }}>
          <div className="video-grid">
            {VIDEOS.map((v) => (
              <div key={v.id} className="video-card-wrap">
                <div className="video-card">
                  <div className="video-thumb">
                    <div style={{ width: '100%', height: '100%', background: v.thumbnailGradient }} />
                  </div>
                  <div className="video-card-overlay" />
                  <div className="play-btn">
                    <svg width="16" height="18" viewBox="0 0 16 18" fill="none">
                      <path d="M2 1l13 8-13 8V1z" fill="white" />
                    </svg>
                  </div>
                  <div className="video-card-body">
                    <div className="video-title">{t(v.title.ka, v.title.en)}</div>
                  </div>
                </div>
                <div className="video-meta-row">
                  <span className="video-cat-pill">{t(v.category.name.ka, v.category.name.en)}</span>
                  <span className="video-date">{v.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Arrow pills */}
          <div className="video-nav">
            <div className="nav-arrow-pill">
              <svg width="120" height="32" viewBox="0 0 120 32" fill="none">
                <path d="M35 16H85" stroke="#1a2942" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M50 6L34 16L50 26" stroke="#1a2942" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </div>
            <div className="nav-arrow-pill">
              <svg width="120" height="32" viewBox="0 0 120 32" fill="none">
                <path d="M35 16H85" stroke="#1a2942" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M70 6L86 16L70 26" stroke="#1a2942" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
