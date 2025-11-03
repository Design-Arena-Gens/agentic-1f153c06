import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Daily ASMR Agent',
  description: 'Get your daily dose of satisfying ASMR videos',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
