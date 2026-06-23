import { ReactNode } from 'react'
import { Loader2 } from 'lucide-react'

export function SectionTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-display font-bold text-turf-800 text-xl tracking-tight ${className}`}>
      {children}
    </h2>
  )
}

export function PageHero({ image, title, subtitle, height = 'h-44' }: {
  image: string; title: string; subtitle?: string; height?: string
}) {
  return (
    <div className={`relative ${height} bg-turf-800 overflow-hidden flex-shrink-0`}>
      <img src={image} alt={title}
        className="absolute inset-0 w-full h-full object-cover object-center"
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
      <div className="hero-gradient absolute inset-0" />
      <div className="relative z-10 flex flex-col justify-end h-full p-5">
        <h1 className="font-display text-white text-2xl font-bold">{title}</h1>
        {subtitle && <p className="text-cream-200 text-sm mt-0.5">{subtitle}</p>}
      </div>
    </div>
  )
}

export function EmptyState({ icon, title, subtitle }: { icon: string; title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-6">
      <span className="text-5xl mb-3">{icon}</span>
      <p className="font-semibold text-turf-700 text-lg">{title}</p>
      {subtitle && <p className="text-turf-400 text-sm mt-1 leading-relaxed">{subtitle}</p>}
    </div>
  )
}

export function LoadingState() {
  return (
    <div className="flex justify-center items-center py-16">
      <Loader2 size={28} className="animate-spin text-turf-300" />
    </div>
  )
}

export function StatBadge({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-cream-100 rounded-xl p-3 text-center">
      <p className="text-turf-500 text-xs font-medium uppercase tracking-wide">{label}</p>
      <p className="font-display text-turf-800 font-bold text-xl mt-0.5">{value}</p>
    </div>
  )
}

export function ContactRow({ icon, label, value, href }: {
  icon: ReactNode; label: string; value: string; href: string
}) {
  return (
    <a href={href} className="flex items-center gap-3 p-4 active:bg-cream-50 transition-colors">
      <div className="w-10 h-10 bg-turf-100 rounded-xl flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-turf-500 font-medium">{label}</p>
        <p className="text-turf-800 font-semibold truncate">{value}</p>
      </div>
      <span className="text-turf-300 flex-shrink-0">›</span>
    </a>
  )
}
