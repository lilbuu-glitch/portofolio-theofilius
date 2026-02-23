import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Theofilius - Data & Business Analyst',
  description: 'Data & Business Analyst specializing in SQL & BigQuery, Python Automation, Gmail API Integration, WhatsApp Cloud API, PRD & System Documentation, and Business Process Optimization.',
  keywords: ['Data Analyst', 'Business Analyst', 'SQL', 'BigQuery', 'Python', 'Automation', 'API Integration', 'PRD'],
  authors: [{ name: 'Theofilius' }],
  openGraph: {
    title: 'Theofilius - Data & Business Analyst',
    description: 'Data & Business Analyst specializing in SQL & BigQuery, Python Automation, and API Integration.',
    type: 'website',
    url: 'https://portofolio-theofilius.vercel.app',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="min-h-screen bg-background text-text">
          {children}
        </div>
      </body>
    </html>
  )
}
