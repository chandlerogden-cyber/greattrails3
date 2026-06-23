import { ExternalLink, Phone } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { COURSE, IMAGES, BOOKING } from '../lib/courseConfig'

const eventTypes = [
  { emoji: '💍', title: 'Weddings', desc: 'Ceremonies and receptions at The Grand Venue', url: 'https://greattrailgc.com/weddings-events/weddings/' },
  { emoji: '🏢', title: 'Corporate Events', desc: 'Business retreats, meetings, team outings', url: 'https://greattrailgc.com/weddings-events/corporate-private-events/' },
  { emoji: '🎉', title: 'Private Parties', desc: 'Birthdays, anniversaries, celebrations', url: 'https://greattrailgc.com/weddings-events/corporate-private-events/' },
  { emoji: '⛳', title: 'Golf Outings', desc: 'Corporate golf days and group tournaments', url: 'https://greattrailgc.com/golf/outings/' },
]

export default function Events() {
  return (
    <>
      <TopBar title="Events & Weddings" showBack />
      <main className="page-scroll">
        {/* Hero */}
        <div className="relative h-52 bg-turf-800 img-skeleton">
          <img src={IMAGES.eventsHero} alt="The Grand Venue"
            className="absolute inset-0 w-full h-full object-cover object-center"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-turf-900/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-5">
            <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest">Minerva, Ohio</p>
            <p className="font-display text-white text-2xl font-bold">The Grand Venue</p>
            <p className="text-cream-300 text-sm">Newly renovated · Opened May 2025</p>
          </div>
        </div>

        <div className="px-4 pt-4 pb-2 space-y-3">
          <div className="flex gap-2">
            <a href={BOOKING.eventInquiry} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">
              <ExternalLink size={17} /> Submit Inquiry
            </a>
            <a href={`tel:${COURSE.phone}`} className="btn-outline px-5">
              <Phone size={17} />
            </a>
          </div>

          <div className="gt-card p-4">
            <p className="font-display font-bold text-turf-800 text-lg mb-2">About The Grand Venue</p>
            <p className="text-turf-500 text-sm leading-relaxed">
              Great Trail's newly renovated event space redefines elegance for weddings, celebrations, and special gatherings — with luxurious furnishings, designer lighting, and full handicap accessibility.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold text-turf-400 uppercase tracking-widest mb-2">Event Types</p>
            <div className="space-y-2">
              {eventTypes.map(({ emoji, title, desc, url }) => (
                <a key={title} href={url} target="_blank" rel="noopener noreferrer"
                  className="gt-card flex items-center gap-4 p-4 active:scale-98 transition-transform">
                  <div className="w-11 h-11 bg-cream-200 rounded-xl flex items-center justify-center flex-shrink-0 text-xl">
                    {emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-turf-800">{title}</p>
                    <p className="text-turf-500 text-sm truncate">{desc}</p>
                  </div>
                  <span className="text-turf-300 flex-shrink-0">›</span>
                </a>
              ))}
            </div>
          </div>

          <div className="gt-card bg-turf-700 text-white p-4">
            <p className="font-display font-bold text-lg mb-1">See Our Gallery</p>
            <p className="text-turf-200 text-sm mb-3">Browse photos of weddings, events, and The Grand Venue.</p>
            <a href="https://greattrailgc.com/weddings-events/event-gallery/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gold-300 text-sm font-semibold">
              View event gallery →
            </a>
          </div>
        </div>
      </main>
    </>
  )
}
