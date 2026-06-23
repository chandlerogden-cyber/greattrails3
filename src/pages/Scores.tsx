import { Routes, Route, Link } from 'react-router-dom'
import { PlusCircle, Clock } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import ScoreLog from './ScoreLog'
import ScoreHistory from './ScoreHistory'
import { useAuth } from '../context/AuthContext'

function ScoresHome() {
  const { user } = useAuth()

  if (!user) {
    return (
      <>
        <TopBar title="Scores" />
        <PageWrapper className="flex flex-col items-center justify-center text-center">
          <span className="text-5xl mb-4">🏌️</span>
          <p className="text-turf-700 font-semibold text-lg mb-1">Track your game</p>
          <p className="text-turf-500 text-sm mb-6">Log hole-by-hole scores and track your progress over time.</p>
          <Link to="/profile" className="btn-primary">Log In to Get Started</Link>
        </PageWrapper>
      </>
    )
  }

  return (
    <>
      <TopBar title="Scores" />
      <PageWrapper>
        <Link to="/scores/log" className="gt-card flex items-center gap-4 p-4 bg-turf-700 text-white active:scale-98 transition-transform">
          <div className="w-12 h-12 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
            <PlusCircle size={22} className="text-gold-300" />
          </div>
          <div>
            <p className="font-semibold text-white">Log a New Round</p>
            <p className="text-turf-200 text-sm">Enter scores hole by hole</p>
          </div>
          <span className="ml-auto text-turf-300 text-xl">›</span>
        </Link>

        <Link to="/scores/history" className="gt-card flex items-center gap-4 p-4 active:scale-98 transition-transform">
          <div className="w-12 h-12 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Clock size={22} className="text-turf-600" />
          </div>
          <div>
            <p className="font-semibold text-turf-800">Score History</p>
            <p className="text-turf-500 text-sm">View all past rounds</p>
          </div>
          <span className="ml-auto text-turf-300 text-xl">›</span>
        </Link>
      </PageWrapper>
    </>
  )
}

export default function Scores() {
  return (
    <Routes>
      <Route index element={<ScoresHome />} />
      <Route path="log" element={<ScoreLog />} />
      <Route path="history" element={<ScoreHistory />} />
    </Routes>
  )
}
