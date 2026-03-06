'use client'
// src/components/layout/Header.tsx
import { useState, useCallback } from 'react'
import type { Lang } from '@/types'
import { LOGO_B64 } from '@/lib/logo'

interface HeaderProps {
  lang: Lang
  dark: boolean
  onToggleLang: () => void
  onToggleDark: () => void
}

const NAV_LINKS = [
  { ka: 'მთავარი',      en: 'Home',     href: '#' },
  { ka: 'სიახლეები',    en: 'News',     href: '#' },
  { ka: 'ვიდეო',        en: 'Video',    href: '#' },
  { ka: 'ქვიზები',      en: 'Quizzes',  href: '#' },
  { ka: 'ჩვენ შესახებ', en: 'About Us', href: '#' },
]

export default function Header({ lang, dark, onToggleLang, onToggleDark }: HeaderProps) {
  const [activeNav, setActiveNav] = useState(0)
  const [menuOpen, setMenuOpen]   = useState(false)
  const t = useCallback((ka: string, en: string) => (lang === 'ka' ? ka : en), [lang])
  const isEn = lang === 'en'

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const input = (e.currentTarget as HTMLFormElement).querySelector('input') as HTMLInputElement
    const q = input?.value.trim()
    if (q) window.location.href = `/search?q=${encodeURIComponent(q)}`
  }

  return (
    <>
      {/* Mobile nav drawer */}
      <div className={`mobile-nav${menuOpen ? ' open' : ''}`}>
        <button className="mobile-nav-close" onClick={() => setMenuOpen(false)}>✕</button>
        {NAV_LINKS.map((l) => (
          <a key={l.en} href={l.href}>{t(l.ka, l.en)}</a>
        ))}
      </div>

      <header>
        <div className="header-inner">

          {/* Burger (mobile) */}
          <div className="burger" onClick={() => setMenuOpen(true)}>
            <span /><span /><span />
          </div>

          {/* Logo */}
          <a href="#" className="logo" style={{ flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_B64} alt="News Megobari Logo" style={{ height: 44, width: 'auto' }} />
            <div className="logo-text">
              <span>news</span>
              <span>megobari</span>
            </div>
          </a>

          {/* Nav pill — always fully visible, untouched */}
          <nav style={{ flex: 1 }}>
            <div className="nav-pill">
              {NAV_LINKS.map((l, i) => (
                <a
                  key={l.en}
                  href={l.href}
                  className={activeNav === i ? 'active' : ''}
                  onClick={() => setActiveNav(i)}
                >
                  {t(l.ka, l.en)}
                </a>
              ))}
            </div>
          </nav>

          {/* Right actions */}
          <div className="header-actions" style={{ flexShrink: 0 }}>

            {/* ── MORPHING SEARCH BOX ──
                Pure CSS animation — input :focus/:not(:placeholder-shown) drives width.
                The × button is a reset that rotates in after the open transition.
                Border is the glass pill token. No JS state needed for open/close.
            ── */}
            <form className="search-box" onSubmit={handleSearch}>
              <input
                className="search-input"
                type="text"
                placeholder={t('მოძებნე...', 'Search...')}
                autoComplete="off"
              />
              <button className="search-btn" type="submit" aria-label="Search">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.8" />
                  <line x1="12.5" y1="12.5" x2="16" y2="16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </form>

            {/* Language toggle */}
            <button
              className="icon-btn"
              onClick={onToggleLang}
              title={isEn ? 'Switch to Georgian' : 'Switch to English'}
              style={{ position: 'relative', overflow: 'visible' }}
            >
              <div style={{ position: 'relative', width: 22, height: 22 }}>
                <div style={{
                  position: 'absolute',
                  top: isEn ? '5px' : '2px', left: isEn ? '5px' : '2px',
                  width: 13, height: 15,
                  background: '#e8eaf0', border: '1.5px solid #1a2942', borderRadius: 2.5,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: isEn ? 2 : 1,
                  transition: 'all 0.35s cubic-bezier(.4,0,.2,1)',
                }}>
                  <span style={{ fontSize: 6.5, fontWeight: 800, color: '#1a2942', lineHeight: 1 }}>
                    {isEn ? 'ა' : 'A'}
                  </span>
                </div>
                <div style={{
                  position: 'absolute',
                  top: isEn ? '2px' : '5px', left: isEn ? '2px' : '5px',
                  width: 13, height: 15,
                  background: '#f2f3f5', border: '1.5px solid #1a2942', borderRadius: 2.5,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  zIndex: isEn ? 1 : 2,
                  transition: 'all 0.35s cubic-bezier(.4,0,.2,1)',
                }}>
                  <span style={{ fontSize: 6.5, fontWeight: 800, color: '#1a2942', lineHeight: 1 }}>
                    {isEn ? 'A' : 'ა'}
                  </span>
                </div>
              </div>
            </button>

            {/* Dark mode toggle */}
            <button
              className="icon-btn"
              onClick={onToggleDark}
              title="Toggle Dark Mode"
              style={dark ? { background: '#2e4060' } : {}}
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" style={{ display: dark ? 'none' : '' }}>
                <path d="M17.5 10.9A7.5 7.5 0 119.1 2.5a5.8 5.8 0 108.4 8.4z" fill="#1a2942" />
              </svg>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" style={{ display: dark ? '' : 'none' }}>
                <circle cx="10" cy="10" r="4" fill="#f5c842" />
                <line x1="10" y1="1"    x2="10" y2="3.5"  stroke="#f5c842" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="10" y1="16.5" x2="10" y2="19"   stroke="#f5c842" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="1"  y1="10"   x2="3.5" y2="10"  stroke="#f5c842" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="16.5" y1="10" x2="19"  y2="10"  stroke="#f5c842" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="3.6"  y1="3.6"  x2="5.4"  y2="5.4"  stroke="#f5c842" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="14.6" y1="14.6" x2="16.4" y2="16.4" stroke="#f5c842" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="14.6" y1="5.4"  x2="16.4" y2="3.6"  stroke="#f5c842" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="3.6"  y1="16.4" x2="5.4"  y2="14.6" stroke="#f5c842" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

          </div>
        </div>
      </header>
    </>
  )
}
