'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Users, Brain, FileText,
  Settings, Activity, LogOut,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSession, signOut } from 'next-auth/react'  

const NAV_ITEMS = [
  {
    group: '主要功能',
    items: [
      { href: '/dashboard',  label: '儀表板', icon: LayoutDashboard },
      { href: '/patients',   label: '病患管理', icon: Users, badge: 5 },
      { href: '/diagnosis',  label: 'AI 診斷分析', icon: Brain },
    ],
  },
  {
    group: '管理',
    items: [
      { href: '/reports',  label: '報告管理', icon: FileText },
      { href: '/settings', label: '系統設定', icon: Settings },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { data: session, status } = useSession()  // ✅ 從 NextAuth 取得 session

  const handleLogout = () => {
    signOut({ callbackUrl: '/login' })  // ✅ 使用 NextAuth 的登出
  }

  // 從 session 取得使用者資料
  const user = session?.user
  const userRole = (user as any)?.role
  const userDepartment = (user as any)?.department

  // 計算頭像初始
  const avatarInitial = user?.name?.[0] ?? '?'

  // 暫時的 badge 數字（之後可以從 API 取得）
  const activeAlertCount = 5

  return (
    <aside className="fixed top-0 left-0 bottom-0 w-[240px] flex flex-col z-50"
      style={{ background: 'var(--surface)', borderRight: '1px solid var(--border)' }}>

      {/* Header - 保持不變 */}
      <div className="px-5 py-6 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-[10px] flex items-center justify-center text-lg flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, var(--accent), var(--purple))' }}>
            <Activity size={18} color="white" />
          </div>
          <div>
            <div className="font-display text-[17px] font-extrabold tracking-tight leading-none">
              MediSight
            </div>
            <div className="font-mono text-[10px] tracking-widest uppercase mt-1"
              style={{ color: 'var(--text-muted)' }}>
              AI · Dashboard
            </div>
          </div>
        </div>
      </div>

      {/* Navigation - 保持不變 */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {NAV_ITEMS.map((group) => (
          <div key={group.group} className="mb-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.1em] px-2 mb-2"
              style={{ color: 'var(--text-muted)' }}>
              {group.group}
            </div>
            {group.items.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link key={item.href} href={item.href}>
                  <div className={cn(
                    'relative flex items-center gap-[10px] px-3 py-[10px] rounded-[8px] cursor-pointer transition-all duration-150 text-sm mb-1',
                    isActive
                      ? 'text-[--accent]'
                      : 'hover:text-[--text]'
                  )}
                    style={{
                      background: isActive ? 'var(--accent-dim)' : undefined,
                      color: isActive ? 'var(--accent)' : 'var(--text-dim)',
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)'
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) (e.currentTarget as HTMLDivElement).style.background = ''
                    }}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-sm"
                        style={{ background: 'var(--accent)' }} />
                    )}
                    <Icon size={15} />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto font-mono text-[10px] font-semibold px-[6px] py-[2px] rounded-full"
                        style={{ background: 'var(--red)', color: 'white' }}>
                        {activeAlertCount}
                      </span>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User Footer - 修正使用 session 資料 */}
      <div className="p-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-3 p-2 rounded-[8px] cursor-pointer group"
          style={{ transition: 'background 0.15s' }}
          onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.background = 'var(--surface2)'}
          onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.background = ''}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-semibold text-white flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #3b82f6, var(--purple))' }}>
            {avatarInitial}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-medium truncate">
              {status === 'loading' ? '載入中...' : (user?.name ?? '訪客')}
            </div>
            <div className="font-mono text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>
              {userDepartment ?? '—'} · {userRole === 'doctor' ? '主治' : (userRole ?? '')}
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            title="登出"
          >
            <LogOut size={14} style={{ color: 'var(--text-muted)' }} />
          </button>
        </div>
      </div>
    </aside>
  )
}