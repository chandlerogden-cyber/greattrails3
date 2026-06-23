import { Phone, ExternalLink, Clock, Flame, Coffee } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { COURSE, IMAGES } from '../lib/courseConfig'

export default function Dining() {
  return (
    <>
      <TopBar title="Dining" showBack />
      <main className="page-scroll">
        <div className="px-4 pt-4 pb-2 space-y-3">

          {/* Tee House Social */}
          <div className="gt-card overflow-hidden">
            <div className="relative h-44 bg-amber-900 img-skeleton">
              <img src={IMAGES.diningTeeHouse} alt="Tee House Social"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-amber-900/85 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <p className="text-amber-300 text-[10px] font-semibold uppercase tracking-widest">Modern American</p>
                <p className="font-display text-white text-xl font-bold">Tee House Social</p>
              </div>
            </div>
            <div className="p-4 space-y-2.5">
              <p className="text-turf-500 text-sm leading-relaxed">
                The social heart of the property. Modern American fare, craft cocktails, an expansive outdoor deck, and a cozy fireplace bar.
              </p>
              <div className="flex items-center gap-2 text-turf-400 text-sm">
                <Clock size={13} className="flex-shrink-0" /><span>Seasonal hours · Call ahead</span>
              </div>
              <div className="flex items-center gap-2 text-turf-400 text-sm">
                <Flame size={13} className="flex-shrink-0" /><span>Outdoor deck · Full bar · Fireplace</span>
              </div>
              <div className="flex gap-2 pt-1">
                <a href={`tel:${COURSE.phone}`} className="btn-outline flex-1 py-3 text-sm">
                  <Phone size={15} /> Call
                </a>
                <a href="https://greattrailgc.com/tee-house-social/" target="_blank" rel="noopener noreferrer"
                  className="btn-primary flex-1 py-3 text-sm">
                  <ExternalLink size={15} /> View Menu
                </a>
              </div>
            </div>
          </div>

          {/* Clubhouse Grille */}
          <div className="gt-card overflow-hidden">
            <div className="relative h-44 bg-turf-800 img-skeleton">
              <img src={IMAGES.diningHero} alt="Clubhouse Grille"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
              <div className="absolute inset-0 bg-gradient-to-t from-turf-900/85 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4">
                <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest">Classic American</p>
                <p className="font-display text-white text-xl font-bold">Clubhouse Grille</p>
              </div>
            </div>
            <div className="p-4 space-y-2.5">
              <p className="text-turf-500 text-sm leading-relaxed">
                Full-service dining in the main clubhouse. American classics in a relaxed setting — perfect before or after your round.
              </p>
              <div className="flex items-center gap-2 text-turf-400 text-sm">
                <Clock size={13} className="flex-shrink-0" /><span>Open daily · Hours vary seasonally</span>
              </div>
              <div className="flex items-center gap-2 text-turf-400 text-sm">
                <Coffee size={13} className="flex-shrink-0" /><span>Breakfast · Lunch · Dinner · Bar</span>
              </div>
              <div className="flex gap-2 pt-1">
                <a href={`tel:${COURSE.phone}`} className="btn-outline flex-1 py-3 text-sm">
                  <Phone size={15} /> Call
                </a>
                <a href="https://greattrailgc.com/clubhouse-grille/" target="_blank" rel="noopener noreferrer"
                  className="btn-primary flex-1 py-3 text-sm">
                  <ExternalLink size={15} /> Learn More
                </a>
              </div>
            </div>
          </div>

          {/* Coming soon */}
          <div className="gt-card p-4 flex items-center gap-3 opacity-50">
            <div className="w-10 h-10 bg-cream-200 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-lg">📱</span>
            </div>
            <div>
              <p className="font-semibold text-turf-700 text-sm">Mobile Pre-Order</p>
              <p className="text-turf-400 text-xs">Coming soon</p>
            </div>
            <span className="ml-auto text-xs bg-cream-200 text-turf-400 px-2 py-1 rounded-full font-medium">Soon</span>
          </div>

          {/* Events */}
          <div className="gt-card bg-turf-700 text-white p-4">
            <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest mb-1">Private Events</p>
            <p className="font-display font-bold text-lg mb-1">Host Your Event Here</p>
            <p className="text-turf-200 text-sm mb-3">Weddings, corporate events, and private parties at The Grand Venue.</p>
            <a href="https://greattrailgc.com/weddings-events/event-inquiry/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-gold-300 text-sm font-semibold">
              Submit an inquiry →
            </a>
          </div>
        </div>
      </main>
    </>
  )
}
