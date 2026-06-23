import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Save, Loader2 } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

// Default pars — 27 holes (3 sets of 9)
const DEFAULT_PARS = [
  4,4,3,5,4,3,4,5,4,  // Front 9
  4,3,5,4,4,3,5,4,4,  // Middle 9
  3,4,5,4,3,4,4,5,4,  // Back 9
]

interface HoleData { strokes: number; putts: number; par: number }

export default function ScoreLog() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [holeCount, setHoleCount] = useState<9|18|27>(18)
  const [currentHole, setCurrentHole] = useState(0)
  const [holes, setHoles] = useState<HoleData[]>(
    DEFAULT_PARS.map(par => ({ strokes: par, putts: 2, par }))
  )
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [step, setStep] = useState<'setup'|'play'|'review'>('setup')

  const playedHoles = holes.slice(0, holeCount)
  const totalStrokes = playedHoles.reduce((s, h) => s + h.strokes, 0)
  const totalPar = playedHoles.reduce((s, h) => s + h.par, 0)
  const scoreToPar = totalStrokes - totalPar
  const current = holes[currentHole]

  function updateHole(field: 'strokes' | 'putts', delta: number) {
    setHoles(prev => {
      const next = [...prev]
      const val = Math.max(1, next[currentHole][field] + delta)
      next[currentHole] = { ...next[currentHole], [field]: val }
      return next
    })
  }

  async function saveRound() {
    if (!user) return
    setSaving(true)
    const today = new Date().toISOString().split('T')[0]
    const { data: round, error } = await supabase
      .from('rounds')
      .insert({
        user_id: user.id,
        played_at: today,
        holes: holeCount,
        total_score: totalStrokes,
        total_putts: playedHoles.reduce((s, h) => s + h.putts, 0),
        notes: notes || null,
      })
      .select()
      .single()

    if (error || !round) { setSaving(false); return }

    await supabase.from('hole_scores').insert(
      playedHoles.map((h, i) => ({
        round_id: round.id,
        hole_number: i + 1,
        par: h.par,
        strokes: h.strokes,
        putts: h.putts,
      }))
    )
    setSaving(false)
    navigate('/scores/history')
  }

  function scoreLabel(diff: number) {
    if (diff <= -2) return { text: 'Eagle 🦅', color: 'text-gold-500' }
    if (diff === -1) return { text: 'Birdie 🐦', color: 'text-turf-500' }
    if (diff === 0)  return { text: 'Par ✓',    color: 'text-turf-700' }
    if (diff === 1)  return { text: 'Bogey',     color: 'text-orange-500' }
    if (diff === 2)  return { text: 'Double',    color: 'text-red-500' }
    return { text: `+${diff}`, color: 'text-red-600' }
  }

  // ── Setup ────────────────────────────────────────────────────────
  if (step === 'setup') {
    return (
      <>
        <TopBar title="New Round" showBack />
        <div className="page-scroll px-4 py-6 space-y-5">
          <div className="gt-card p-5 space-y-4">
            <h2 className="section-heading">How many holes?</h2>
            <div className="flex gap-2">
              {([9, 18, 27] as const).map(n => (
                <button
                  key={n}
                  onClick={() => setHoleCount(n)}
                  className={`flex-1 py-4 rounded-2xl font-display font-bold text-2xl
                               transition-all active:scale-95
                               ${holeCount === n
                                 ? 'bg-turf-700 text-white shadow-card-lg'
                                 : 'bg-cream-200 text-turf-600'}`}
                >
                  {n}
                  <span className="block text-xs font-sans font-medium mt-0.5 opacity-75">holes</span>
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => setStep('play')} className="btn-primary w-full">
            Start Round
          </button>
        </div>
      </>
    )
  }

  // ── Play ─────────────────────────────────────────────────────────
  if (step === 'play') {
    const diff = current.strokes - current.par
    const { text: label, color } = scoreLabel(diff)

    return (
      <>
        <TopBar
          title={`Hole ${currentHole + 1} of ${holeCount}`}
          showBack
          right={
            <button onClick={() => setStep('review')} className="text-turf-600 text-sm font-semibold px-1">
              Review
            </button>
          }
        />
        <div className="page-scroll px-4 py-4 space-y-3">
          {/* Progress dots */}
          <div className="flex gap-1 justify-center flex-wrap px-2">
            {Array.from({ length: holeCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentHole(i)}
                className={`w-2 h-2 rounded-full transition-all
                  ${i === currentHole ? 'bg-turf-700 scale-125' : 'bg-cream-300'}`}
              />
            ))}
          </div>

          {/* Score display */}
          <div className="gt-card p-5 text-center">
            <p className="text-xs text-turf-400 uppercase tracking-widest font-semibold mb-1">Par {current.par}</p>
            <p className="font-display font-bold text-6xl text-turf-800 mb-1">{current.strokes}</p>
            <p className={`text-sm font-semibold ${color}`}>{label}</p>
          </div>

          {/* Strokes */}
          <div className="gt-card p-4">
            <p className="text-xs font-semibold text-turf-500 uppercase tracking-wide text-center mb-3">Strokes</p>
            <div className="flex items-center justify-between gap-4">
              <button onClick={() => updateHole('strokes', -1)}
                className="w-14 h-14 rounded-2xl bg-cream-200 flex items-center justify-center active:bg-cream-300">
                <ChevronLeft size={24} className="text-turf-700" />
              </button>
              <span className="font-display font-bold text-4xl text-turf-800">{current.strokes}</span>
              <button onClick={() => updateHole('strokes', +1)}
                className="w-14 h-14 rounded-2xl bg-turf-700 flex items-center justify-center active:bg-turf-800">
                <ChevronRight size={24} className="text-white" />
              </button>
            </div>
          </div>

          {/* Putts */}
          <div className="gt-card p-4">
            <p className="text-xs font-semibold text-turf-500 uppercase tracking-wide text-center mb-3">Putts</p>
            <div className="flex items-center justify-between gap-4">
              <button onClick={() => updateHole('putts', -1)}
                className="w-14 h-14 rounded-2xl bg-cream-200 flex items-center justify-center active:bg-cream-300">
                <ChevronLeft size={24} className="text-turf-700" />
              </button>
              <span className="font-display font-bold text-4xl text-turf-800">{current.putts}</span>
              <button onClick={() => updateHole('putts', +1)}
                className="w-14 h-14 rounded-2xl bg-turf-700 flex items-center justify-center active:bg-turf-800">
                <ChevronRight size={24} className="text-white" />
              </button>
            </div>
          </div>

          {/* Nav */}
          <div className="flex gap-3">
            <button onClick={() => setCurrentHole(h => Math.max(0, h - 1))}
              disabled={currentHole === 0} className="btn-outline flex-1 disabled:opacity-30">
              ← Prev
            </button>
            {currentHole < holeCount - 1 ? (
              <button onClick={() => setCurrentHole(h => h + 1)} className="btn-primary flex-1">
                Next →
              </button>
            ) : (
              <button onClick={() => setStep('review')} className="btn-gold flex-1">
                Review Round
              </button>
            )}
          </div>
        </div>
      </>
    )
  }

  // ── Review ───────────────────────────────────────────────────────
  return (
    <>
      <TopBar title="Review Round" showBack />
      <div className="page-scroll px-4 py-4 space-y-4">
        <div className="gt-card bg-turf-700 text-white p-5 text-center">
          <p className="text-turf-200 text-sm">Total Score</p>
          <p className="font-display font-bold text-5xl mt-1">{totalStrokes}</p>
          <p className={`text-lg font-semibold mt-1 ${scoreToPar > 0 ? 'text-orange-300' : 'text-gold-300'}`}>
            {scoreToPar === 0 ? 'Even par' : scoreToPar > 0 ? `+${scoreToPar}` : scoreToPar}
            {' '}({holeCount} holes)
          </p>
        </div>

        <div className="gt-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-cream-200 text-turf-600 text-xs uppercase tracking-wide">
                <th className="py-2 px-3 text-left">Hole</th>
                <th className="py-2 px-3 text-center">Par</th>
                <th className="py-2 px-3 text-center">Score</th>
                <th className="py-2 px-3 text-center">+/-</th>
              </tr>
            </thead>
            <tbody>
              {holes.slice(0, holeCount).map((h, i) => {
                const d = h.strokes - h.par
                const { color } = scoreLabel(d)
                return (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-cream-50'}>
                    <td className="py-2 px-3 font-semibold text-turf-700">{i + 1}</td>
                    <td className="py-2 px-3 text-center text-turf-500">{h.par}</td>
                    <td className="py-2 px-3 text-center font-bold text-turf-800">{h.strokes}</td>
                    <td className={`py-2 px-3 text-center font-semibold ${color}`}>
                      {d === 0 ? 'E' : d > 0 ? `+${d}` : d}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div>
          <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Notes</label>
          <input type="text" className="gt-input" placeholder="How'd it go?" value={notes}
            onChange={(e) => setNotes(e.target.value)} />
        </div>

        <div className="flex gap-3">
          <button onClick={() => setStep('play')} className="btn-outline flex-1">← Edit</button>
          <button onClick={saveRound} disabled={saving} className="btn-primary flex-1">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <><Save size={16} /> Save Round</>}
          </button>
        </div>
      </div>
    </>
  )
}
