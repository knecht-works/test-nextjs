import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Next.js Test | Knecht',
  robots: 'noindex,follow',
  icons: '/favicon.svg',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://knecht.works/styleguide/kit.css" />
        <script src="https://knecht.works/styleguide/kit.js" defer />
      </head>
      <body className="kit-body kit-light">{children}</body>
    </html>
  )
}
