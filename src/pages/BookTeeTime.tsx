import { ExternalLink, Phone, Flag, Clock } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { COURSE, IMAGES, BOOKING } from '../lib/courseConfig'

export default function BookTeeTime() {
  return (
    <>
      <TopBar title="Book Tee Time" showBack />
      <main className="page-scroll">
        {/* Hero */}
        <div className="relative h-44 bg-turf-800 img-skeleton">
          <img src={IMAGES.course1} alt="Great Trail Golf Course"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-turf-900/80 to-turf-900/10" />
          <div className="absolute bottom-0 left-0 p-5">
            <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest">27 Holes</p>
            <p className="font-display text-white text-2xl font-bold">Book a Tee Time</p>
          </div>
        </div>

        <div className="px-4 pt-4 pb-2 space-y-3">
          <a href={BOOKING.teeTime} target="_blank" rel="noopener noreferrer"
            className="btn-primary w-full text-base">
            <Flag size={20} /> Book Tee Time Online
          </a>

          <div className="gt-card p-4 space-y-3">
            <p className="font-semibold text-turf-800">Booking Info</p>
            <div className="flex items-start gap-3 text-sm text-turf-500">
              <Clock size={15} className="text-turf-300 flex-shrink-0 mt-0.5" />
              <span>{COURSE.hours}</span>
            </div>
            <div className="flex items-start gap-3 text-sm text-turf-500">
              <Flag size={15} className="text-turf-300 flex-shrink-0 mt-0.5" />
              <span>27 holes — 3 unique 9-hole courses · Bent grass greens</span>
            </div>
            <p className="text-turf-300 text-xs pt-1 border-t border-cream-100">
              Opens in your browser via Club Caddie, Great Trail's official booking system.
            </p>
          </div>

          <div className="gt-card p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-turf-800">Rates &amp; Passes</p>
              <p className="text-turf-500 text-sm">Green fees, season passes, twilight</p>
            </div>
            <a href="https://greattrailgc.com/golf/rates-passes/" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 text-turf-600 text-sm font-semibold flex-shrink-0 ml-3">
              View <ExternalLink size={13} />
            </a>
          </div>

          <div className="pt-1">
            <p className="text-center text-turf-400 text-sm mb-3">Prefer to call?</p>
            <a href={`tel:${COURSE.phone}`} className="btn-outline w-full">
              <Phone size={18} /> {COURSE.phoneDisplay}
            </a>
          </div>
        </div>
      </main>
    </>
  )
}
