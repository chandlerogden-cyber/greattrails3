import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { COURSE } from '../lib/courseConfig'

const EMBED_KEY = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY

export default function Contact() {
  const mapSrc = EMBED_KEY
    ? `https://www.google.com/maps/embed/v1/place?key=${EMBED_KEY}&q=10154+Great+Trail+Dr,+Minerva,+OH+44657`
    : null

  return (
    <>
      <TopBar title="Contact & Directions" showBack />
      <main className="page-scroll">
        <div className="px-4 pt-4 pb-2 space-y-3">

          {/* Map */}
          <div className="gt-card overflow-hidden">
            {mapSrc ? (
              <iframe src={mapSrc} title="Great Trail location"
                className="w-full h-48 border-0" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <a href={COURSE.mapsUrl} target="_blank" rel="noopener noreferrer"
                className="flex flex-col items-center justify-center h-40 bg-turf-50 gap-2">
                <MapPin size={28} className="text-turf-400" />
                <p className="text-turf-500 text-sm font-medium">Tap to open in Maps</p>
              </a>
            )}
            <div className="p-4">
              <p className="font-semibold text-turf-800">{COURSE.address}</p>
              <p className="text-turf-400 text-sm">{COURSE.cityStateZip}</p>
              <a href={COURSE.mapsUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 mt-2 text-turf-600 text-sm font-semibold">
                Get Directions →
              </a>
            </div>
          </div>

          {/* Big tap targets */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { href: `tel:${COURSE.phone}`, Icon: Phone, label: 'Call', cls: 'btn-primary' },
              { href: `mailto:${COURSE.email}`, Icon: Mail, label: 'Email', cls: 'btn-outline' },
              { href: COURSE.mapsUrl, Icon: MapPin, label: 'Map', cls: 'btn-outline', ext: true },
            ].map(({ href, Icon, label, cls, ext }) => (
              <a key={label} href={href} {...(ext ? { target:'_blank', rel:'noopener noreferrer' } : {})}
                className={`${cls} flex-col gap-1 py-4 text-xs font-semibold`}>
                <Icon size={20} />{label}
              </a>
            ))}
          </div>

          {/* Contact details */}
          <div className="gt-card divide-y divide-cream-100">
            {[
              { href: `tel:${COURSE.phone}`, Icon: Phone, label: 'Phone', value: COURSE.phoneDisplay },
              { href: `mailto:${COURSE.email}`, Icon: Mail, label: 'Email', value: COURSE.email },
            ].map(({ href, Icon, label, value }) => (
              <a key={label} href={href}
                className="flex items-center gap-3 px-4 py-3.5 active:bg-cream-50 transition-colors">
                <div className="w-9 h-9 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-turf-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-turf-400 font-medium">{label}</p>
                  <p className="text-turf-800 font-semibold text-sm truncate">{value}</p>
                </div>
                <span className="text-turf-300 flex-shrink-0">›</span>
              </a>
            ))}
            <div className="flex items-center gap-3 px-4 py-3.5">
              <div className="w-9 h-9 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock size={16} className="text-turf-700" />
              </div>
              <div>
                <p className="text-[11px] text-turf-400 font-medium">Hours</p>
                <p className="text-turf-800 font-semibold text-sm">{COURSE.hours}</p>
              </div>
            </div>
          </div>

          {/* Social */}
          <div className="gt-card p-4">
            <p className="font-semibold text-turf-800 mb-3">Follow Us</p>
            <div className="flex gap-2">
              <a href={COURSE.facebook} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white rounded-xl py-3 text-sm font-semibold active:opacity-80">
                <Facebook size={16} /> Facebook
              </a>
              <a href={COURSE.instagram} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-br from-purple-500 via-pink-500 to-amber-400 text-white rounded-xl py-3 text-sm font-semibold active:opacity-80">
                <Instagram size={16} /> Instagram
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
