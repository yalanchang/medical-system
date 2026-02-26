import type { Metadata } from 'next'
import { Syne, DM_Sans, DM_Mono } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import Providers from '@/components/layout/Providers'
import './globals.css'

const syne   = Syne({ subsets: ['latin'], variable: '--font-syne',    weight: ['400','600','700','800'] })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', weight: ['300','400','500'] })
const dmMono = DM_Mono({ subsets: ['latin'], variable: '--font-dm-mono', weight: ['400','500'] })

export const metadata: Metadata = {
  title: 'MediSight AI — 智慧醫療診斷後台',
  description: 'AI-powered smart healthcare dashboard',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-TW" className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'var(--surface2)', color: 'var(--text)',
                border: '1px solid var(--border-bright)',
                fontFamily: 'var(--font-dm-sans)', fontSize: '13px',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
