// src/app/layout.tsx
import type { Metadata } from 'next'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: 'News Megobari',
  description: 'ნიუს მეგობარი — Georgian news platform',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ka">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('theme')==='dark'){document.body&&document.body.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      {/* suppressHydrationWarning prevents false alarms from browser extensions */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
