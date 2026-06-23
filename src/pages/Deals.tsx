import { useEffect, useState } from 'react'
import { Tag, ExternalLink } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { LoadingState, EmptyState } from '../components/ui'
import { supabase, Deal } from '../lib/supabase'

const typeColors: Record<string, string> = {
  'Hot Deal':           'bg-red-100 text-red-700',
  'Course Update':      'bg-turf-100 text-turf-700',
  'Frost Delay':        'bg-blue-100 text-blue-700',
  'Restaurant Special': 'bg-amber-100 text-amber-700',
  'Stay-and-Play':      'bg-purple-100 text-purple-700',
  'Event':              'bg-pink-100 text-pink-700',
}

export default function Deals() {
  const [deals, setDeals] = useState<Deal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from('deals').select('*').eq('is_active', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => { setDeals(data ?? []); setLoading(false) })
  }, [])

  function daysLeft(expiresAt: string | null) {
    if (!expiresAt) return null
    const diff = Math.ceil((new Date(expiresAt).getTime() - Date.now()) / 86400000)
    if (diff < 0) return null
    if (diff === 0) return 'Expires today'
    return `${diff}d left`
  }

  return (
    <>
      <TopBar title="Deals & Updates" showBack />
      <PageWrapper>
        {loading ? (
          <LoadingState />
        ) : deals.length === 0 ? (
          <>
            <EmptyState
              icon="🏷️"
              title="No active deals"
              subtitle="Check back soon for specials, course updates, and offers"
            />
            <a href="https://greattrailgc.com/hot-deals-specials/" target="_blank" rel="noopener noreferrer"
              className="btn-outline w-full">
              <ExternalLink size={16} /> View deals on website
            </a>
          </>
        ) : (
          <div className="space-y-3">
            {deals.map((deal) => {
              const remaining = daysLeft(deal.expires_at)
              const typeColor = typeColors['Hot Deal']
              return (
                <div key={deal.id} className="gt-card overflow-hidden">
                  {deal.image_url && (
                    <img src={deal.image_url} alt={deal.title}
                      className="w-full h-36 object-cover" />
                  )}
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-display font-bold text-turf-800 text-lg leading-snug flex-1">
                        {deal.title}
                      </h3>
                      {remaining && (
                        <span className="bg-gold-300/30 text-gold-600 text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap flex-shrink-0">
                          {remaining}
                        </span>
                      )}
                    </div>
                    <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2 ${typeColor}`}>
                      <Tag size={10} className="inline mr-1" />Hot Deal
                    </span>
                    <p className="text-turf-600 text-sm leading-relaxed">{deal.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <div className="gt-card p-4 text-center">
          <p className="text-turf-500 text-sm">
            Follow us for the latest offers on{' '}
            <a href="https://www.facebook.com/profile.php?id=100063539021967" target="_blank" rel="noopener noreferrer"
              className="text-turf-700 font-semibold underline">Facebook</a>
          </p>
        </div>
      </PageWrapper>
    </>
  )
}
