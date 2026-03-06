'use client'
// src/lib/useLang.ts
import { useState, useCallback } from 'react'
import type { Lang } from '@/types'

export function useLang() {
  const [lang, setLangState] = useState<Lang>('ka')

  const toggleLang = useCallback(() => {
    setLangState(prev => (prev === 'ka' ? 'en' : 'ka'))
  }, [])

  const t = useCallback(
    (ka: string, en: string) => (lang === 'ka' ? ka : en),
    [lang]
  )

  return { lang, toggleLang, t }
}
