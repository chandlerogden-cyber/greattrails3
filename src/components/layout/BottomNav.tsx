import { NavLink } from 'react-router-dom'
import { Home, Flag, BarChart2, Compass, User } from 'lucide-react'

const tabs = [
  { to: '/',        label: 'Home',    Icon: Home },
  { to: '/golf',    label: 'Golf',    Icon: Flag },
  { to: '/scores',  label: 'Scores',  Icon: BarChart2 },
  { to: '/explore', label: 'Explore', Icon: Compass },
  { to: '/profile', label: 'Profile', Icon: User },
]

export function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 no-select"
      style={{
        background: 'rgba(255,255,255,0.97)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderTop: '1px solid rgba(0,0,0,0.08)',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.08)',
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
    >
      <div className="flex items-stretch" style={{ height: '56px' }}>
        {tabs.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5
               transition-all duration-150 active:scale-90 active:opacity-70
               ${isActive ? 'text-turf-700' : 'text-turf-300'}`
            }
          >
            {({ isActive }) => (
              <>
                <div className={`relative transition-all duration-200
                  ${isActive ? 'scale-110' : 'scale-100'}`}>
                  <Icon
                    size={22}
                    strokeWidth={isActive ? 2.25 : 1.75}
                  />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2
                                     w-1 h-1 rounded-full bg-gold-500" />
                  )}
                </div>
                <span className={`text-[10px] font-semibold tracking-wide mt-0.5
                  ${isActive ? 'text-turf-700' : 'text-turf-400'}`}>
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
