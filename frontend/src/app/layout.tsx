import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MoodFlix - Watch Together',
  description: 'Social watch-party platform to watch videos with friends',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  )
}

