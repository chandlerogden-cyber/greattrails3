import { ExternalLink, Phone, Bed, Star } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { COURSE, IMAGES, BOOKING } from '../lib/courseConfig'

const amenities = ['Accessible Parking','Full Bar Access','Golf Course Views','Pro Shop Access','Event Venue','Restaurant On-Site']

export default function BookLodging() {
  return (
    <>
      <TopBar title="Lodging" showBack />
      <main className="page-scroll">
        {/* Hero */}
        <div className="relative h-52 bg-turf-800 img-skeleton">
          <img src={IMAGES.lodgingHero} alt="The Inn at Great Trail"
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-turf-900/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-5">
            <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest">Northeast Ohio</p>
            <p className="font-display text-white text-2xl font-bold">The Inn at Great Trail</p>
            <p className="text-cream-300 text-sm">5 guest rooms · 2 premier suites</p>
          </div>
        </div>

        <div className="px-4 pt-4 pb-2 space-y-3">
          <div className="flex gap-2">
            <a href={BOOKING.lodging} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">
              <Bed size={18} /> Book a Room
            </a>
            <a href={`tel:${COURSE.phone}`} className="btn-outline px-5">
              <Phone size={18} />
            </a>
          </div>

          <div className="gt-card p-4">
            <p className="font-display font-bold text-turf-800 text-lg mb-2">About The Inn</p>
            <p className="text-turf-500 text-sm leading-relaxed">
              Nestled among the rolling hills of Northeast Ohio, The Inn at Great Trail offers a charming retreat just steps from the fairways. Modern comfort with timeless character.
            </p>
          </div>

          <div className="gt-card overflow-hidden">
            <div className="relative h-32 bg-turf-100 img-skeleton">
              <img src={IMAGES.lodgingInterior} alt="Inn Interior"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
            </div>
            <div className="p-4">
              <p className="font-semibold text-turf-800 mb-1">Central Hub for Hospitality</p>
              <p className="text-turf-500 text-sm leading-relaxed">
                Located within our 30,000 sq ft complex — steps from the Clubhouse, Pro Shop, Grand Venue, and Tee House Social.
              </p>
            </div>
          </div>

          <div className="gt-card p-4">
            <p className="font-semibold text-turf-800 mb-3 flex items-center gap-2">
              <Star size={15} className="text-gold-500" /> Amenities
            </p>
            <div className="grid grid-cols-2 gap-y-2 gap-x-3">
              {amenities.map(a => (
                <div key={a} className="flex items-center gap-2 text-turf-600 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 flex-shrink-0" />
                  {a}
                </div>
              ))}
            </div>
          </div>

          <div className="gt-card bg-turf-700 text-white p-4">
            <p className="text-gold-300 text-[10px] font-semibold uppercase tracking-widest mb-1">Package</p>
            <p className="font-display font-bold text-xl mb-1">Stay &amp; Play</p>
            <p className="text-turf-200 text-sm mb-3">Overnight lodging + a round of golf — best value getaway.</p>
            <a href="https://greattrailgc.com/stay-and-play/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 bg-gold-500 text-turf-900 font-bold text-sm px-4 py-2.5 rounded-xl">
              View Stay &amp; Play →
            </a>
          </div>

          <a href="https://greattrailgc.com/rooms-suites/" target="_blank" rel="noopener noreferrer"
            className="btn-outline w-full">
            <ExternalLink size={16} /> View All Rooms &amp; Suites
          </a>
        </div>
      </main>
    </>
  )
}
