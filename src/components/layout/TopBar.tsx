import { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

interface TopBarProps {
  title?: string
  showBack?: boolean
  right?: ReactNode
  transparent?: boolean
}

export function TopBar({ title, showBack = false, right, transparent = false }: TopBarProps) {
  const navigate = useNavigate()

  return (
    <header className={transparent ? 'app-header-transparent' : 'app-header'}>
      <div className="app-header-inner">
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="flex items-center gap-0.5 text-turf-600 active:opacity-50
                       transition-opacity -ml-1 min-w-[44px] min-h-[44px]
                       justify-center rounded-xl"
          >
            <ChevronLeft size={22} strokeWidth={2.5} />
            <span className="text-sm font-semibold">Back</span>
          </button>
        )}

        {title && (
          <h1 className={`font-display font-bold text-turf-800 text-[17px] leading-tight
                          ${showBack ? 'flex-1 text-center' : 'flex-1'}
                          ${right && showBack ? 'mr-[60px]' : ''}`}>
            {title}
          </h1>
        )}

        {right && (
          <div className="ml-auto flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-end">
            {right}
          </div>
        )}

        {/* Spacer to balance back button when right slot is empty */}
        {showBack && !right && <div className="w-[60px] flex-shrink-0" />}
      </div>
    </header>
  )
}
