import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LaunchSeq — Automated Startup Launch Sequences',
  description: 'Pre-built launch sequences for Product Hunt, social media, and email lists with timing automation and templates. Built for solo founders and small teams.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="96c91b54-2415-49f7-a13a-d737f2763240"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
