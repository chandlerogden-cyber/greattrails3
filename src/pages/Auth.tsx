import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { COURSE, IMAGES } from '../lib/courseConfig'

type Tab = 'login' | 'signup'

export default function Auth() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleSubmit = async () => {
    setError(null); setMessage(null)
    if (!email || !password) { setError('Please enter your email and password.'); return }
    if (tab === 'signup' && !fullName) { setError('Please enter your name.'); return }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setLoading(true)
    try {
      if (tab === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (error) throw new Error(error.message.includes('Invalid') ? 'Incorrect email or password.' : error.message)
        navigate('/')
      } else {
        const { error } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { data: { full_name: fullName.trim() } },
        })
        if (error) throw error
        setMessage('Check your email to confirm your account, then log in.')
        setTab('login'); setPassword('')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally { setLoading(false) }
  }

  return (
    <div className="flex flex-col min-h-dvh bg-turf-800">
      {/* Clean branded header — logo on solid dark green, safe area handled */}
      <div
        className="flex flex-col items-center justify-center text-center px-6 pb-8"
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 2.5rem)' }}
      >
        <img
          src={IMAGES.logo}
          alt={COURSE.name}
          className="w-44 max-w-[75vw] object-contain"
          style={{ filter: 'brightness(0) invert(1)' }}
          onError={(e) => {
            const el = e.target as HTMLImageElement; el.style.display = 'none'
          }}
        />
        <p className="text-turf-400 text-xs font-medium mt-2 tracking-wide">{COURSE.location}</p>
      </div>

      {/* White card sheet */}
      <div className="flex-1 bg-cream-100 rounded-t-3xl px-5 pt-6"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 2rem)' }}>

        {/* Tab switcher */}
        <div className="flex bg-cream-200 rounded-2xl p-1 mb-5">
          {(['login', 'signup'] as Tab[]).map((t) => (
            <button key={t}
              onClick={() => { setTab(t); setError(null); setMessage(null) }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                ${tab === t ? 'bg-white text-turf-800 shadow-sm' : 'text-turf-500'}`}>
              {t === 'login' ? 'Log In' : 'Sign Up'}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {tab === 'signup' && (
            <div>
              <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1.5">Full Name</label>
              <input className="gt-input" type="text" placeholder="Jane Smith"
                value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" />
            </div>
          )}
          <div>
            <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1.5">Email</label>
            <input className="gt-input" type="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)}
              autoComplete="email" inputMode="email" />
          </div>
          <div>
            <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1.5">Password</label>
            <div className="relative">
              <input className="gt-input pr-12"
                type={showPass ? 'text' : 'password'}
                placeholder={tab === 'signup' ? 'At least 6 characters' : '••••••••'}
                value={password} onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-turf-300 p-1 min-w-[44px] min-h-[44px] flex items-center justify-center">
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-4 text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl p-3">{error}</div>
        )}
        {message && (
          <div className="mt-4 text-sm text-turf-700 bg-turf-50 border border-turf-100 rounded-xl p-3">{message}</div>
        )}

        <button onClick={handleSubmit} disabled={loading} className="btn-primary w-full mt-5">
          {loading ? <Loader2 size={18} className="animate-spin" />
            : tab === 'login' ? 'Log In' : 'Create Account'}
        </button>

        {tab === 'login' && (
          <button
            onClick={async () => {
              if (!email) { setError('Enter your email first.'); return }
              setLoading(true)
              const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
                redirectTo: window.location.origin,
              })
              setLoading(false)
              if (error) setError(error.message)
              else setMessage('Password reset email sent.')
            }}
            disabled={loading}
            className="w-full mt-3 text-turf-400 text-sm text-center py-3 min-h-[44px]">
            Forgot password?
          </button>
        )}

        <p className="text-center text-turf-300 text-xs mt-5">
          By continuing you agree to our{' '}
          <a href="https://greattrailgc.com/terms/" target="_blank" rel="noopener noreferrer"
            className="underline text-turf-500">Terms of Use</a>
        </p>
      </div>
    </div>
  )
}
