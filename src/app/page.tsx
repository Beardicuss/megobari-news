'use client'
// src/app/page.tsx
import { useLang } from '@/lib/useLang'
import { useDark } from '@/lib/useDark'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import CtaRow from '@/components/sections/CtaRow'
import VideoSection from '@/components/sections/VideoSection'
import BlogSection from '@/components/sections/BlogSection'
import ArticlesSection from '@/components/sections/ArticlesSection'

export default function HomePage() {
  const { lang, toggleLang } = useLang()
  const { dark, toggleDark } = useDark()

  return (
    <>
      <Header lang={lang} dark={dark} onToggleLang={toggleLang} onToggleDark={toggleDark} />
      <main>
        <HeroSection lang={lang} />
        <CtaRow lang={lang} />
        <VideoSection lang={lang} />
        <BlogSection lang={lang} />
        <ArticlesSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
