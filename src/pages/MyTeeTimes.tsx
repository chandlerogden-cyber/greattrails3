import { useEffect, useState } from 'react'
import { Plus, Trash2, Calendar, Users, Loader2 } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { supabase, TeeTime } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

function formatDate(d: string) {
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric'
  })
}
function formatTime(t: string) {
  const [h, m] = t.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`
}

export default function MyTeeTimes() {
  const { user } = useAuth()
  const [teeTimes, setTeeTimes] = useState<TeeTime[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)

  // Form state
  const [date, setDate] = useState('')
  const [time, setTime] = useState('08:00')
  const [players, setPlayers] = useState(1)
  const [holes, setHoles] = useState(18)
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (!user) return
    fetchTeeTimes()
  }, [user])

  async function fetchTeeTimes() {
    setLoading(true)
    const { data } = await supabase
      .from('tee_times')
      .select('*')
      .eq('user_id', user!.id)
      .order('tee_date', { ascending: true })
    setTeeTimes(data ?? [])
    setLoading(false)
  }

  async function addTeeTime() {
    if (!user || !date) return
    setSaving(true)
    await supabase.from('tee_times').insert({
      user_id: user.id,
      tee_date: date,
      tee_time: time,
      players,
      holes,
      notes: notes || null,
    })
    setSaving(false)
    setShowForm(false)
    setDate(''); setTime('08:00'); setPlayers(1); setHoles(18); setNotes('')
    fetchTeeTimes()
  }

  async function deleteTeeTime(id: string) {
    await supabase.from('tee_times').delete().eq('id', id)
    setTeeTimes(prev => prev.filter(t => t.id !== id))
  }

  if (!user) {
    return (
      <>
        <TopBar title="My Tee Times" showBack />
        <PageWrapper className="flex flex-col items-center justify-center text-center">
          <p className="text-turf-600 mb-4">Log in to track your tee times.</p>
          <Link to="/profile" className="btn-primary">Log In</Link>
        </PageWrapper>
      </>
    )
  }

  return (
    <>
      <TopBar
        title="My Tee Times"
        showBack
        right={
          <button onClick={() => setShowForm(!showForm)} className="text-turf-700 active:opacity-60">
            <Plus size={22} strokeWidth={2} />
          </button>
        }
      />

      <PageWrapper>
        {/* Add form */}
        {showForm && (
          <section className="gt-card p-4 space-y-3">
            <h3 className="font-semibold text-turf-800">Log a Tee Time</h3>
            <div>
              <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Date</label>
              <input type="date" className="gt-input" value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]} />
            </div>
            <div>
              <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Tee Time</label>
              <input type="time" className="gt-input" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Players</label>
                <select className="gt-input" value={players} onChange={(e) => setPlayers(+e.target.value)}>
                  {[1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div className="flex-1">
                <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Holes</label>
                <select className="gt-input" value={holes} onChange={(e) => setHoles(+e.target.value)}>
                  <option value={9}>9</option>
                  <option value={18}>18</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Notes (optional)</label>
              <input type="text" className="gt-input" placeholder="e.g. Cart reserved" value={notes}
                onChange={(e) => setNotes(e.target.value)} />
            </div>
            <div className="flex gap-2 pt-1">
              <button onClick={() => setShowForm(false)} className="btn-outline flex-1">Cancel</button>
              <button onClick={addTeeTime} disabled={!date || saving} className="btn-primary flex-1">
                {saving ? <Loader2 size={16} className="animate-spin" /> : 'Save'}
              </button>
            </div>
          </section>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={24} className="animate-spin text-turf-400" />
          </div>
        ) : teeTimes.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Calendar size={40} className="text-turf-200 mb-3" />
            <p className="text-turf-500 font-medium">No tee times yet</p>
            <p className="text-turf-400 text-sm mt-1">Tap + to log your next round</p>
          </div>
        ) : (
          <section className="space-y-2">
            {teeTimes.map((t) => (
              <div key={t.id} className="gt-card p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-turf-100 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <p className="text-[10px] text-turf-500 uppercase font-semibold">
                    {new Date(t.tee_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short' })}
                  </p>
                  <p className="font-display font-bold text-turf-800 text-xl leading-none">
                    {new Date(t.tee_date + 'T00:00:00').getDate()}
                  </p>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-turf-800">{formatDate(t.tee_date)}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-turf-500 text-sm">{formatTime(t.tee_time)}</span>
                    <span className="flex items-center gap-1 text-turf-400 text-sm">
                      <Users size={12} />
                      {t.players}
                    </span>
                    <span className="text-turf-400 text-sm">{t.holes} holes</span>
                  </div>
                  {t.notes && <p className="text-turf-400 text-xs mt-0.5 truncate">{t.notes}</p>}
                </div>
                <button
                  onClick={() => deleteTeeTime(t.id)}
                  className="p-2 text-red-300 active:text-red-500"
                  aria-label="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </section>
        )}
      </PageWrapper>
    </>
  )
}
