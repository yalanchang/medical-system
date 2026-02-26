'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Activity, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState<'login' | 'register'>('login')

  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regDept, setRegDept] = useState('')
  const [regRole, setRegRole] = useState('doctor')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await signIn('credentials', {
      email, password, redirect: false,
    })
    setLoading(false)
    if (res?.error) {
      setError('Email 或密碼錯誤')
    } else {
      router.push('/dashboard')
      router.refresh()
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: regName, email: regEmail,
          password: regPassword, department: regDept, role: regRole,
        }),
      })
      const json = await res.json()
      if (!json.success) {
        setError(json.error)
        setLoading(false)
        return
      }
      await signIn('credentials', { email: regEmail, password: regPassword, redirect: false })
      router.push('/dashboard')
    } catch {
      setError('註冊失敗，請稍後再試')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', background: 'var(--surface2)',
    border: '1px solid var(--border)', borderRadius: 8,
    color: 'var(--text)', fontFamily: 'var(--font-dm-sans)',
    fontSize: 14, padding: '10px 14px', outline: 'none',
    transition: 'border-color 0.15s',
  }

  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 12, fontFamily: 'var(--font-dm-mono)',
    color: 'var(--text-muted)', marginBottom: 6, letterSpacing: '0.05em',
  }

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        position: 'fixed', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{
        width: '100%', maxWidth: 420, padding: '0 24px',
      }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 16, margin: '0 auto 14px',
            background: 'linear-gradient(135deg, var(--accent), var(--purple))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Activity size={24} color="white" />
          </div>
          <div style={{ fontFamily: 'var(--font-syne)', fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em' }}>
            MediSight AI
          </div>
          <div style={{ fontFamily: 'var(--font-dm-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 4, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            智慧醫療診斷後台
          </div>
        </div>

        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 16, overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)' }}>
            {(['login', 'register'] as const).map((t) => (
              <button key={t} onClick={() => { setTab(t); setError('') }}
                style={{
                  flex: 1, padding: '14px', fontSize: 13, fontWeight: 500,
                  fontFamily: 'var(--font-dm-sans)', cursor: 'pointer',
                  background: 'transparent',
                  borderBottom: `2px solid ${tab === t ? 'var(--accent)' : 'transparent'}`,
                  color: tab === t ? 'var(--accent)' : 'var(--text-muted)',
                  transition: 'all 0.15s', marginBottom: -1,
                }}>
                {t === 'login' ? '登入' : '註冊'}
              </button>
            ))}
          </div>

          <div style={{ padding: 28 }}>
            {error && (
              <div style={{
                background: 'var(--red-dim)', border: '1px solid rgba(255,64,96,0.2)',
                borderRadius: 8, padding: '10px 14px', marginBottom: 18,
                fontSize: 13, color: 'var(--red)',
              }}>
                {error}
              </div>
            )}

            {tab === 'login' ? (
              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div>
                  <label style={labelStyle}>EMAIL</label>
                  <input
                    type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="doctor@hospital.com" required style={inputStyle}
                    onFocus={(e) => (e.target as HTMLInputElement).style.borderColor = 'var(--accent)'}
                    onBlur={(e) => (e.target as HTMLInputElement).style.borderColor = 'var(--border)'}
                  />
                </div>
                <div>
                  <label style={labelStyle}>密碼</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPw ? 'text' : 'password'} value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••" required style={{ ...inputStyle, paddingRight: 42 }}
                      onFocus={(e) => (e.target as HTMLInputElement).style.borderColor = 'var(--accent)'}
                      onBlur={(e) => (e.target as HTMLInputElement).style.borderColor = 'var(--border)'}
                    />
                    <button type="button" onClick={() => setShowPw(!showPw)}
                      style={{
                        position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                        background: 'none', color: 'var(--text-muted)', cursor: 'pointer',
                      }}>
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>
                <button type="submit" disabled={loading}
                  style={{
                    marginTop: 4, padding: '12px', borderRadius: 8, fontSize: 14, fontWeight: 600,
                    fontFamily: 'var(--font-dm-sans)', cursor: loading ? 'not-allowed' : 'pointer',
                    background: loading ? 'var(--surface2)' : 'var(--accent)',
                    color: loading ? 'var(--text-muted)' : '#000',
                    border: 'none', transition: 'all 0.15s', opacity: loading ? 0.7 : 1,
                  }}>
                  {loading ? '登入中...' : '登入'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { label: '姓名', value: regName, set: setRegName, placeholder: '王醫師', type: 'text' },
                  { label: 'EMAIL', value: regEmail, set: setRegEmail, placeholder: 'doctor@hospital.com', type: 'email' },
                  { label: '密碼', value: regPassword, set: setRegPassword, placeholder: '至少 6 位', type: 'password' },
                  { label: '科別', value: regDept, set: setRegDept, placeholder: '心臟內科', type: 'text' },
                ].map((f) => (
                  <div key={f.label}>
                    <label style={labelStyle}>{f.label}</label>
                    <input
                      type={f.type} value={f.value} onChange={(e) => f.set(e.target.value)}
                      placeholder={f.placeholder} required style={inputStyle}
                      onFocus={(e) => (e.target as HTMLInputElement).style.borderColor = 'var(--accent)'}
                      onBlur={(e) => (e.target as HTMLInputElement).style.borderColor = 'var(--border)'}
                    />
                  </div>
                ))}
                <div>
                  <label style={labelStyle}>角色</label>
                  <select value={regRole} onChange={(e) => setRegRole(e.target.value)}
                    style={{ ...inputStyle, cursor: 'pointer' }}>
                    <option value="doctor">醫師</option>
                    <option value="nurse">護理師</option>
                    <option value="admin">管理員</option>
                  </select>
                </div>
                <button type="submit" disabled={loading}
                  style={{
                    marginTop: 4, padding: '12px', borderRadius: 8, fontSize: 14, fontWeight: 600,
                    fontFamily: 'var(--font-dm-sans)', cursor: loading ? 'not-allowed' : 'pointer',
                    background: loading ? 'var(--surface2)' : 'var(--accent)',
                    color: loading ? 'var(--text-muted)' : '#000',
                    border: 'none', transition: 'all 0.15s', opacity: loading ? 0.7 : 1,
                  }}>
                  {loading ? '註冊中...' : '建立帳號'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
