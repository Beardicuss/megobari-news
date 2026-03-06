'use client'
// src/components/sections/HeroSection.tsx
import type { Lang } from '@/types'
import { HERO_POST, HERO_SIDEBAR } from '@/lib/data'

interface Props { lang: Lang }

export default function HeroSection({ lang }: Props) {
  const t = (ka: string, en: string) => (lang === 'ka' ? ka : en)

  return (
    <div className="hero">
      <div className="hero-inner">
        <div className="hero-card">
          {/* BG image placeholder */}
          <div className="hero-bg-img">
            <div style={{ width: '100%', height: '100%', background: HERO_POST.imageGradient }} />
          </div>

          {/* Left content */}
          <div className="hero-left">
            <div>
              <span className="hero-category">{t(HERO_POST.category.name.ka, HERO_POST.category.name.en)}</span>
              <h1 className="hero-title">{t(HERO_POST.title.ka, HERO_POST.title.en)}</h1>
              {HERO_POST.excerpt && (
                <p className="hero-excerpt">{t(HERO_POST.excerpt.ka, HERO_POST.excerpt.en)}</p>
              )}
            </div>
            <div className="hero-meta">
              <span className="cat-tag">{t(HERO_POST.category.name.ka, HERO_POST.category.name.en)}</span>
              <span className="date">{HERO_POST.date}</span>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="hero-right">
            {HERO_SIDEBAR.map((item) => (
              <div key={item.id} className="hero-side-item">
                <div className="hero-side-thumb">
                  <div style={{ width: '100%', height: 68, background: item.imageGradient ?? 'linear-gradient(135deg,#1a3a4c,#0d2030)' }} />
                </div>
                <div>
                  <div className="hero-side-title">{t(item.title.ka, item.title.en)}</div>
                  <div className="hero-side-date">{item.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
