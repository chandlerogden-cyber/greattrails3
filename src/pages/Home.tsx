import { Link } from 'react-router-dom'
import { Flag, Bed, UtensilsCrossed, CloudSun, Tag, Phone, MapPin, Heart } from 'lucide-react'
import { PageWrapper } from '../components/layout/PageWrapper'
import { useAuth } from '../context/AuthContext'
import { COURSE, IMAGES } from '../lib/courseConfig'

const quickActions = [
  { label: 'Tee Time',  icon: Flag,            to: '/golf/book',      bg: 'bg-turf-700',  text: 'text-white' },
  { label: 'Lodging',   icon: Bed,             to: '/explore/lodge',  bg: 'bg-turf-600',  text: 'text-white' },
  { label: 'Dining',    icon: UtensilsCrossed, to: '/explore/dining', bg: 'bg-amber-700', text: 'text-white' },
  { label: 'Weather',   icon: CloudSun,        to: '/explore/weather',bg: 'bg-sky-600',   text: 'text-white' },
  { label: 'Deals',     icon: Tag,             to: '/explore/deals',  bg: 'bg-gold-500',  text: 'text-turf-900' },
  { label: 'Events',    icon: Heart,           to: '/explore/events', bg: 'bg-turf-500',  text: 'text-white' },
]

const pillars = [
  { emoji: '⛳', title: 'Golf',      desc: '27 Holes · Bent Grass',          to: '/golf' },
  { emoji: '🍽️', title: 'Dine',      desc: 'Tee House & Grille',             to: '/explore/dining' },
  { emoji: '🛏️', title: 'Stay',      desc: 'The Inn at Great Trail',         to: '/explore/lodge' },
  { emoji: '💍', title: 'Celebrate', desc: 'Weddings & Events',              to: '/explore/events' },
]

export default function Home() {
  const { user } = useAuth()
  const firstName = user?.user_metadata?.full_name?.split(' ')[0] ?? null

  return (
    <div className="flex flex-col min-h-full">

      {/* ── Splash / Hero ─────────────────────────────────────────────────
          Logo on a clean branded gradient — no busy photo behind it.
          Safe area handled via padding-top on this block.           */}
      <div
        className="flex flex-col items-center justify-center text-center px-6 pb-7 bg-turf-800 flex-shrink-0"
        style={{ paddingTop: 'calc(env(safe-area-inset-top) + 2rem)' }}
      >
        <img
          src={IMAGES.logo}
          alt={COURSE.name}
          className="w-52 max-w-[80vw] object-contain drop-shadow-md"
          style={{ filter: 'brightness(0) invert(1)' }} /* forces white logo on dark bg */
          onError={(e) => {
            /* fallback: show text if logo fails */
            const el = e.target as HTMLImageElement
            el.style.display = 'none'
            const p = document.createElement('p')
            p.className = 'text-white font-display font-bold text-2xl'
            p.textContent = 'Great Trail Golf Course'
            el.parentNode?.appendChild(p)
          }}
        />
        <p className="text-gold-300 text-[11px] font-semibold tracking-[0.2em] uppercase mt-2">
          {COURSE.location}
        </p>
        {firstName && (
          <p className="text-turf-300 text-sm mt-1">Welcome back, {firstName}!</p>
        )}
      </div>

      {/* ── Course photo strip ────────────────────────────────────────── */}
      <div className="relative h-36 bg-turf-700 flex-shrink-0">
        <img
          src={IMAGES.heroHome}
          alt="Great Trail Golf Course"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-turf-900/60 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-center px-5">
          <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest">27 Holes</p>
          <p className="text-white font-display font-bold text-xl leading-tight">Championship Golf</p>
          <Link to="/golf/book"
            className="mt-2 inline-flex items-center gap-1 bg-gold-500 text-turf-900 text-xs font-bold px-3 py-1.5 rounded-full active:opacity-75">
            Book Tee Time →
          </Link>
        </div>
      </div>

      <PageWrapper>
        {/* Quick actions */}
        <section>
          <div className="grid grid-cols-3 gap-2">
            {quickActions.map(({ label, icon: Icon, to, bg, text }) => (
              <Link key={to} to={to}
                className={`${bg} ${text} rounded-2xl p-3 flex flex-col items-center gap-1.5
                            active:scale-95 transition-transform duration-100`}
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.12)' }}>
                <Icon size={20} strokeWidth={1.75} />
                <span className="text-[11px] font-semibold text-center leading-tight">{label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Golf · Dine · Stay · Celebrate */}
        <section>
          <p className="text-[11px] font-semibold text-turf-400 uppercase tracking-widest mb-2">
            At Great Trail
          </p>
          <div className="grid grid-cols-2 gap-2">
            {pillars.map(({ emoji, title, desc, to }) => (
              <Link key={to} to={to}
                className="gt-card p-3.5 flex flex-col gap-1 active:scale-98 transition-transform">
                <span className="text-2xl leading-none">{emoji}</span>
                <p className="font-display font-bold text-turf-800 text-base mt-1">{title}</p>
                <p className="text-turf-500 text-xs leading-snug">{desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured — Lodging */}
        <section className="gt-card overflow-hidden">
          <div className="relative h-32 bg-turf-700 img-skeleton">
            <img src={IMAGES.lodgingHero} alt="The Inn at Great Trail"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            <div className="absolute inset-0 bg-gradient-to-t from-turf-900/80 to-transparent" />
            <div className="absolute bottom-0 left-0 p-3">
              <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest">Lodging</p>
              <p className="text-white font-display font-bold text-lg leading-tight">The Inn at Great Trail</p>
            </div>
          </div>
          <div className="px-4 py-3 flex items-center justify-between">
            <p className="text-turf-500 text-sm">5 rooms · 2 premier suites</p>
            <Link to="/explore/lodge"
              className="text-turf-700 text-sm font-bold active:opacity-60">Book →</Link>
          </div>
        </section>

        {/* Stay & Play */}
        <section className="gt-card bg-turf-700 text-white p-4">
          <p className="text-gold-300 text-[10px] font-semibold tracking-widest uppercase mb-1">Best Value</p>
          <p className="font-display font-bold text-xl mb-1">Stay &amp; Play Package</p>
          <p className="text-turf-200 text-sm leading-relaxed mb-3">
            Golf + overnight lodging — the ultimate Northeast Ohio getaway.
          </p>
          <Link to="/explore/lodge"
            className="inline-flex items-center gap-1.5 bg-gold-500 text-turf-900 font-bold text-sm px-4 py-2.5 rounded-xl active:opacity-80">
            Book Stay &amp; Play →
          </Link>
        </section>

        {/* Contact strip */}
        <section className="gt-card divide-y divide-cream-100">
          <a href={`tel:${COURSE.phone}`}
            className="list-row active:bg-cream-50">
            <div className="w-9 h-9 rounded-xl bg-turf-100 flex items-center justify-center flex-shrink-0">
              <Phone size={17} className="text-turf-700" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] text-turf-400 font-medium">Pro Shop</p>
              <p className="text-turf-800 font-semibold text-sm">{COURSE.phoneDisplay}</p>
            </div>
            <span className="text-turf-300 text-base">›</span>
          </a>
          <a href={COURSE.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="list-row">
            <div className="w-9 h-9 rounded-xl bg-turf-100 flex items-center justify-center flex-shrink-0">
              <MapPin size={17} className="text-turf-700" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] text-turf-400 font-medium">Address</p>
              <p className="text-turf-800 font-semibold text-sm">{COURSE.address}</p>
            </div>
            <span className="text-turf-300 text-base">›</span>
          </a>
        </section>

        <div className="h-1" />
      </PageWrapper>
    </div>
  )
}
