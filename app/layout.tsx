import React from "react"
import type { Metadata, Viewport } from 'next'
import { Dancing_Script, Quicksand } from 'next/font/google'

import './globals.css'

const _dancing = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-serif',
})

const _quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-sans',
})

export const metadata: Metadata = {
  title: 'Happy Valentine\'s Day',
  description: 'A special Valentine\'s Day message just for you',
}

export const viewport: Viewport = {
  themeColor: '#e11d6d',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_dancing.variable} ${_quicksand.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
