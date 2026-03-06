'use client'
// src/lib/useDark.ts
import { useState, useEffect, useCallback } from 'react'

export function useDark() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('theme') : null
    if (stored === 'dark') {
      setDark(true)
      document.body.classList.add('dark')
    }
  }, [])

  const toggleDark = useCallback(() => {
    setDark(prev => {
      const next = !prev
      document.body.classList.toggle('dark', next)
      localStorage.setItem('theme', next ? 'dark' : 'light')
      return next
    })
  }, [])

  return { dark, toggleDark }
}
