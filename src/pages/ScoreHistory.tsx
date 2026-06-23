import { useEffect, useState } from 'react'
import { Loader2, BarChart2 } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { supabase, Round } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export default function ScoreHistory() {
  const { user } = useAuth()
  const [rounds, setRounds] = useState<Round[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    supabase
      .from('rounds')
      .select('*')
      .eq('user_id', user.id)
      .order('played_at', { ascending: false })
      .then(({ data }) => {
        setRounds(data ?? [])
        setLoading(false)
      })
  }, [user])

  const avg = rounds.length
    ? Math.round(rounds.reduce((s, r) => s + r.total_score, 0) / rounds.length)
    : null

  return (
    <>
      <TopBar title="Score History" showBack />
      <PageWrapper>
        {rounds.length > 0 && (
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Rounds', value: rounds.length },
              { label: 'Best', value: Math.min(...rounds.map(r => r.total_score)) },
              { label: 'Avg', value: avg },
            ].map(({ label, value }) => (
              <div key={label} className="gt-card p-3 text-center">
                <p className="text-turf-400 text-xs font-medium">{label}</p>
                <p className="font-display font-bold text-turf-800 text-2xl mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 size={24} className="animate-spin text-turf-400" />
          </div>
        ) : rounds.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <BarChart2 size={40} className="text-turf-200 mb-3" />
            <p className="text-turf-500 font-medium">No rounds logged yet</p>
          </div>
        ) : (
          <section className="space-y-2">
            {rounds.map((r) => {
              const date = new Date(r.played_at + 'T00:00:00')
              return (
                <div key={r.id} className="gt-card p-4 flex items-center gap-3">
                  <div className="w-12 h-12 bg-turf-100 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                    <p className="text-[10px] text-turf-500 uppercase font-semibold">
                      {date.toLocaleDateString('en-US', { month: 'short' })}
                    </p>
                    <p className="font-display font-bold text-turf-800 text-xl leading-none">
                      {date.getDate()}
                    </p>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-turf-800">
                      {date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </p>
                    <p className="text-turf-500 text-sm">{r.holes} holes{r.notes ? ` · ${r.notes}` : ''}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold text-turf-800 text-2xl">{r.total_score}</p>
                    {r.total_putts && (
                      <p className="text-turf-400 text-xs">{r.total_putts} putts</p>
                    )}
                  </div>
                </div>
              )
            })}
          </section>
        )}
      </PageWrapper>
    </>
  )
}
