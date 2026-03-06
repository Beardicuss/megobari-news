'use client'
// src/components/layout/Footer.tsx
import type { Lang } from '@/types'
import { LOGO_B64 } from '@/lib/logo'

interface FooterProps { lang: Lang }

const PAGES = [
  { ka: 'სიახლეები',    en: 'News',       href: '#' },
  { ka: 'ვიდეო',        en: 'Video',      href: '#' },
  { ka: 'ბლოგი',        en: 'Blog',       href: '#' },
  { ka: 'სტატიები',     en: 'Articles',   href: '#' },
  { ka: 'პოლიტიკა',     en: 'Politics',   href: '#' },
  { ka: 'ტექნოლოგიები', en: 'Technology', href: '#' },
  { ka: 'სპორტი',       en: 'Sport',      href: '#' },
  { ka: 'მეცნიერება',   en: 'Science',    href: '#' },
  { ka: 'ჩვენ შესახებ', en: 'About Us',   href: '#' },
]

export default function Footer({ lang }: FooterProps) {
  const t = (ka: string, en: string) => (lang === 'ka' ? ka : en)

  return (
    <footer style={{ padding: '32px 20px 24px', marginTop: 40 }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', background: 'var(--navy)', borderRadius: 24, padding: '44px 48px 28px' }}>
        {/* 3-col grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 0, alignItems: 'start' }}>

          {/* LEFT — Logo */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_B64} alt="Megobari Act" style={{ height: 70, width: 'auto' }} />
            <div>
              <div style={{ fontSize: 15, color: '#fff', letterSpacing: '.5px' }}>
                <span style={{ fontWeight: 900 }}>MEGOBARI</span>
                <span style={{ fontWeight: 400 }}> ACT</span>
              </div>
              <div style={{ fontSize: 8, fontWeight: 500, color: 'rgba(255,255,255,.35)', letterSpacing: 2, marginTop: 2 }}>
                MAKE GEORGIA GREAT AGAIN
              </div>
            </div>
          </div>

          {/* CENTER — Join Us + socials */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <div style={{ border: '1.5px solid rgba(255,255,255,.5)', borderRadius: 50, padding: '9px 28px', cursor: 'pointer' }}>
              <span style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>{t('შემოგვიერთდი', 'Join Us')}</span>
            </div>

            {/* Social icons — uiverse.io wilsondesouza fill-up style */}
            <ul className="example-2">
              {/* Facebook */}
              <li className="icon-content">
                <a href="#" aria-label="Facebook" data-social="facebook">
                  <div className="filled" />
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z" />
                  </svg>
                </a>
                <div className="tooltip">Facebook</div>
              </li>
              {/* Instagram */}
              <li className="icon-content">
                <a href="#" aria-label="Instagram" data-social="instagram">
                  <div className="filled" />
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                  </svg>
                </a>
                <div className="tooltip">Instagram</div>
              </li>
              {/* YouTube */}
              <li className="icon-content">
                <a href="#" aria-label="Youtube" data-social="youtube">
                  <div className="filled" />
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z" />
                  </svg>
                </a>
                <div className="tooltip">Youtube</div>
              </li>
              {/* TikTok */}
              <li className="icon-content">
                <a href="#" aria-label="TikTok" data-social="tiktok">
                  <div className="filled" />
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3z" />
                  </svg>
                </a>
                <div className="tooltip">TikTok</div>
              </li>
            </ul>
          </div>

          {/* RIGHT — Pages */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 20 }}>
            <div style={{ border: '1.5px solid rgba(255,255,255,.5)', borderRadius: 50, padding: '9px 28px', cursor: 'pointer' }}>
              <span style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>{t('გვერდები', 'Pages')}</span>
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
              {PAGES.map((p) => (
                <li key={p.en}>
                  <a href={p.href} style={{ color: 'rgba(255,255,255,.65)', fontSize: 15 }}>
                    {t(p.ka, p.en)}
                  </a>
                </li>
              ))}
              <li style={{ marginTop: 2 }}>
                <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#cc2222', fontSize: 15, fontWeight: 700 }}>
                  {t('პეტიცია', 'Petition')}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1.5 10.5L10 2M10 2H4.5M10 2V7.5" stroke="#cc2222" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
              <li>
                <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#b8963e', fontSize: 15, fontWeight: 700 }}>
                  {t('დონაცია', 'Donation')}
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1.5 10.5L10 2M10 2H4.5M10 2V7.5" stroke="#b8963e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ marginTop: 36, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,.08)', textAlign: 'center' }}>
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,.3)' }}>{t('ნიუს მეგობარი 2025', 'News Megobari 2025')}</span>
        </div>
      </div>
    </footer>
  )
}
