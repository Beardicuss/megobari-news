'use client'
// src/components/sections/CtaRow.tsx
import type { Lang } from '@/types'

interface Props { lang: Lang }

const ArrowIcon = ({ color }: { color: string }) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M5 17L17 5M17 5H8M17 5V14" stroke={color} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function CtaRow({ lang }: Props) {
  const t = (ka: string, en: string) => (lang === 'ka' ? ka : en)
  return (
    <div className="cta-row">
      <button className="cta-btn petition">
        <span>{t('პეტიცია', 'Petition')}</span>
        <ArrowIcon color="#8B1A1A" />
      </button>
      <button className="cta-btn donation">
        <span>{t('დონაცია', 'Donation')}</span>
        <ArrowIcon color="#b8963e" />
      </button>
    </div>
  )
}
