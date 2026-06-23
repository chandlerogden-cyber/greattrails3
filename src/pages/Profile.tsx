import { useEffect, useState } from 'react'
import { LogOut, Edit2, Save, Loader2, User, ChevronRight, Flag, BarChart2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { supabase, Profile } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { IMAGES } from '../lib/courseConfig'

export default function ProfilePage() {
  const { user, signOut } = useAuth()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [handicap, setHandicap] = useState('')

  useEffect(() => {
    if (!user) return
    supabase.from('profiles').select('*').eq('id', user.id).maybeSingle()
      .then(({ data }) => {
        if (data) { setProfile(data); setFullName(data.full_name ?? ''); setPhone(data.phone ?? ''); setHandicap(data.handicap?.toString() ?? '') }
        else setFullName(user.user_metadata?.full_name ?? '')
      })
  }, [user])

  async function saveProfile() {
    if (!user) return
    setSaving(true)
    const { data } = await supabase.from('profiles')
      .upsert({ id: user.id, full_name: fullName || null, phone: phone || null, handicap: handicap ? parseFloat(handicap) : null })
      .select().single()
    if (data) setProfile(data)
    setSaving(false); setEditing(false)
  }

  if (!user) {
    return (
      <div className="flex flex-col min-h-dvh bg-turf-800">
        <div className="flex flex-col items-center justify-center text-center px-6 pb-8"
          style={{ paddingTop: 'calc(env(safe-area-inset-top) + 2.5rem)' }}>
          <img src={IMAGES.logo} alt="Great Trail" className="w-40 max-w-[75vw] object-contain"
            style={{ filter: 'brightness(0) invert(1)' }}
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <p className="text-turf-400 text-xs font-medium mt-2">Sign in to your account</p>
        </div>
        <div className="flex-1 bg-cream-100 rounded-t-3xl px-5 pt-8 flex flex-col items-center text-center"
          style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 5rem)' }}>
          <div className="w-16 h-16 rounded-full bg-turf-100 flex items-center justify-center mb-4">
            <User size={28} className="text-turf-300" />
          </div>
          <p className="font-display font-bold text-turf-800 text-xl mb-1">Welcome, Golfer</p>
          <p className="text-turf-400 text-sm mb-6 leading-relaxed max-w-xs">
            Log in to track tee times, log scores, and manage your profile.
          </p>
          <Link to="/auth" className="btn-primary w-full max-w-xs">Log In or Sign Up</Link>
        </div>
      </div>
    )
  }

  const initials = (profile?.full_name || user.email || 'G')
    .split(' ').map((s: string) => s[0]).join('').slice(0, 2).toUpperCase()

  return (
    <>
      <TopBar title="Profile"
        right={!editing ? (
          <button onClick={() => setEditing(true)}
            className="text-turf-600 active:opacity-50 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl">
            <Edit2 size={18} />
          </button>
        ) : undefined}
      />
      <PageWrapper>
        {/* Avatar */}
        <div className="flex flex-col items-center py-3">
          <div className="w-20 h-20 rounded-full bg-turf-700 flex items-center justify-center mb-3"
            style={{ boxShadow: '0 4px 16px rgba(26,58,42,0.25)' }}>
            <span className="font-display font-bold text-white text-2xl">{initials}</span>
          </div>
          <p className="font-display font-bold text-turf-800 text-xl">{profile?.full_name || 'Golfer'}</p>
          <p className="text-turf-400 text-sm mt-0.5">{user.email}</p>
          {profile?.handicap != null && (
            <div className="mt-2 bg-turf-100 px-3 py-1 rounded-full">
              <p className="text-turf-700 text-xs font-semibold">Handicap {profile.handicap}</p>
            </div>
          )}
        </div>

        {editing && (
          <div className="gt-card p-4 space-y-3">
            <p className="font-semibold text-turf-800">Edit Profile</p>
            {[
              { label: 'Full Name', value: fullName, set: setFullName, type: 'text', placeholder: 'Your name' },
              { label: 'Phone', value: phone, set: setPhone, type: 'tel', placeholder: '(330) 555-0100' },
              { label: 'Handicap', value: handicap, set: setHandicap, type: 'number', placeholder: 'e.g. 12.4' },
            ].map(({ label, value, set, type, placeholder }) => (
              <div key={label}>
                <label className="text-xs font-semibold text-turf-400 uppercase tracking-wide block mb-1.5">{label}</label>
                <input className="gt-input" type={type} placeholder={placeholder}
                  value={value} onChange={e => set(e.target.value)} />
              </div>
            ))}
            <div className="flex gap-2 pt-1">
              <button onClick={() => setEditing(false)} className="btn-outline flex-1">Cancel</button>
              <button onClick={saveProfile} disabled={saving} className="btn-primary flex-1">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <><Save size={15} /> Save</>}
              </button>
            </div>
          </div>
        )}

        <div className="gt-card divide-y divide-cream-100">
          {[
            { to: '/golf/my-tee-times', Icon: Flag, label: 'My Tee Times' },
            { to: '/scores/history', Icon: BarChart2, label: 'Score History' },
          ].map(({ to, Icon, label }) => (
            <Link key={to} to={to} className="flex items-center gap-3 px-4 py-3.5 active:bg-cream-50 transition-colors">
              <div className="w-9 h-9 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={16} className="text-turf-600" />
              </div>
              <p className="flex-1 text-turf-800 font-medium">{label}</p>
              <ChevronRight size={16} className="text-turf-300" />
            </Link>
          ))}
        </div>

        <button onClick={signOut}
          className="w-full flex items-center justify-center gap-2 py-4 text-red-400 font-semibold text-sm active:opacity-60 min-h-[44px]">
          <LogOut size={16} /> Sign Out
        </button>
      </PageWrapper>
    </>
  )
}
