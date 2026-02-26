'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import { useAuthStore, useDemoLogin } from '@/store/authStore'

interface AppShellProps {
  children: React.ReactNode
  title: string
}

export default function AppShell({ children, title }: AppShellProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const demoLogin = useDemoLogin()
  const router = useRouter()

  // Auto-login for demo purposes
  useEffect(() => {
    if (!isAuthenticated) {
      demoLogin()
    }
  }, [isAuthenticated, demoLogin])

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg)' }}>
      <Sidebar />
      <div className="flex-1 flex flex-col ml-[240px] min-w-0">
        <Topbar title={title} />
        <main className="flex-1 p-7">
          {children}
        </main>
      </div>
    </div>
  )
}