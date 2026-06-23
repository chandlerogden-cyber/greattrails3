import { Routes, Route, Link } from 'react-router-dom'
import { CloudSun, UtensilsCrossed, Bed, Tag, MapPin, Heart } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import Weather from './Weather'
import Dining from './Dining'
import BookLodging from './BookLodging'
import Deals from './Deals'
import Contact from './Contact'
import Events from './Events'

const sections = [
  { to: '/explore/weather', label: 'Weather',         sub: 'Current conditions & forecast',  icon: CloudSun,        bg: 'bg-sky-50',      accent: 'text-sky-600' },
  { to: '/explore/dining',  label: 'Dining',          sub: 'Tee House Social & Grille',       icon: UtensilsCrossed, bg: 'bg-amber-50',    accent: 'text-amber-700' },
  { to: '/explore/lodge',   label: 'Lodging',         sub: 'The Inn at Great Trail',          icon: Bed,             bg: 'bg-turf-50',     accent: 'text-turf-600' },
  { to: '/explore/events',  label: 'Events & Weddings', sub: 'The Grand Venue',              icon: Heart,           bg: 'bg-pink-50',     accent: 'text-pink-600' },
  { to: '/explore/deals',   label: 'Deals & Updates', sub: 'Hot specials & course news',     icon: Tag,             bg: 'bg-gold-300/20', accent: 'text-gold-600' },
  { to: '/explore/contact', label: 'Contact & Hours', sub: 'Directions, phone & more',       icon: MapPin,          bg: 'bg-cream-200',   accent: 'text-turf-600' },
]

function ExploreHome() {
  return (
    <>
      <TopBar title="Explore" />
      <PageWrapper>
        <div className="space-y-2">
          {sections.map(({ to, label, sub, icon: Icon, bg, accent }) => (
            <Link key={to} to={to}
              className="gt-card flex items-center gap-4 p-4 active:scale-98 transition-transform">
              <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                <Icon size={22} className={accent} strokeWidth={1.75} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-turf-800">{label}</p>
                <p className="text-turf-500 text-sm truncate">{sub}</p>
              </div>
              <span className="text-turf-300 text-xl flex-shrink-0">›</span>
            </Link>
          ))}
        </div>
      </PageWrapper>
    </>
  )
}

export default function Explore() {
  return (
    <Routes>
      <Route index element={<ExploreHome />} />
      <Route path="weather" element={<Weather />} />
      <Route path="dining"  element={<Dining />} />
      <Route path="lodge"   element={<BookLodging />} />
      <Route path="events"  element={<Events />} />
      <Route path="deals"   element={<Deals />} />
      <Route path="contact" element={<Contact />} />
    </Routes>
  )
}
