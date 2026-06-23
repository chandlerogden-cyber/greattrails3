import { useEffect, useState } from 'react'
import { Loader2, Droplets, Wind, Thermometer } from 'lucide-react'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const LAT = import.meta.env.VITE_LAT || '40.7284'
const LON = import.meta.env.VITE_LON || '-81.1007'

interface CurrentWeather {
  name: string
  main: { temp: number; feels_like: number; humidity: number }
  wind: { speed: number }
  weather: { description: string; icon: string }[]
}

interface ForecastItem {
  dt: number
  main: { temp_min: number; temp_max: number }
  weather: { description: string; icon: string }[]
  pop: number
}

function iconUrl(code: string) {
  return `https://openweathermap.org/img/wn/${code}@2x.png`
}

function formatDay(dt: number) {
  return new Date(dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

// Collapse 3-hour forecast into daily buckets
function toDailyForecasts(list: ForecastItem[]) {
  const days: Record<string, ForecastItem & { temps: number[] }> = {}
  list.forEach(item => {
    const day = new Date(item.dt * 1000).toLocaleDateString('en-US')
    if (!days[day]) {
      days[day] = { ...item, temps: [item.main.temp_min, item.main.temp_max] }
    } else {
      days[day].temps.push(item.main.temp_min, item.main.temp_max)
      if (item.pop > days[day].pop) days[day].pop = item.pop
    }
  })
  return Object.values(days).slice(1, 6).map(d => ({
    ...d,
    main: { temp_min: Math.min(...d.temps), temp_max: Math.max(...d.temps) },
  }))
}

export default function Weather() {
  const [current, setCurrent] = useState<CurrentWeather | null>(null)
  const [forecast, setForecast] = useState<ForecastItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!API_KEY) {
      setError('Add VITE_OPENWEATHER_API_KEY to your Netlify environment variables.')
      setLoading(false)
      return
    }

    const base = `https://api.openweathermap.org/data/2.5`
    Promise.all([
      fetch(`${base}/weather?lat=${LAT}&lon=${LON}&units=imperial&appid=${API_KEY}`).then(r => r.json()),
      fetch(`${base}/forecast?lat=${LAT}&lon=${LON}&units=imperial&appid=${API_KEY}`).then(r => r.json()),
    ])
      .then(([cur, fore]) => {
        setCurrent(cur)
        setForecast(toDailyForecasts(fore.list))
        setLoading(false)
      })
      .catch(() => {
        setError('Could not load weather. Check your API key in Netlify env vars.')
        setLoading(false)
      })
  }, [])

  return (
    <>
      <TopBar title="Weather" showBack />
      <PageWrapper>
        {loading && (
          <div className="flex justify-center py-16">
            <Loader2 size={28} className="animate-spin text-turf-400" />
          </div>
        )}

        {error && (
          <div className="gt-card p-5 text-center">
            <p className="text-turf-500 text-sm">{error}</p>
          </div>
        )}

        {current && (
          <>
            {/* Current conditions */}
            <div className="gt-card bg-turf-700 text-white p-5">
              <p className="text-turf-200 text-xs font-semibold uppercase tracking-widest mb-2">
                Minerva, Ohio — Now
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-6xl">{Math.round(current.main.temp)}°</p>
                  <p className="text-turf-200 text-sm capitalize mt-1">
                    {current.weather[0].description}
                  </p>
                  <p className="text-turf-300 text-xs mt-0.5">
                    Feels like {Math.round(current.main.feels_like)}°
                  </p>
                </div>
                <img
                  src={iconUrl(current.weather[0].icon)}
                  alt={current.weather[0].description}
                  className="w-20 h-20 -mr-2"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-turf-600">
                {[
                  { icon: Droplets, label: 'Humidity', value: `${current.main.humidity}%` },
                  { icon: Wind,     label: 'Wind',     value: `${Math.round(current.wind.speed)} mph` },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="text-center">
                    <Icon size={16} className="text-turf-300 mx-auto mb-1" />
                    <p className="text-white font-semibold text-sm">{value}</p>
                    <p className="text-turf-400 text-xs">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Golf condition */}
            <div className="gt-card p-4">
              <div className="flex items-center gap-2 mb-1">
                <Thermometer size={16} className="text-turf-500" />
                <p className="font-semibold text-turf-800">Golf Conditions</p>
              </div>
              <p className="text-turf-500 text-sm">
                {current.main.temp >= 60 && current.wind.speed < 20
                  ? '⛳ Great day to play! Conditions look favorable.'
                  : current.main.temp < 50
                  ? '🧥 Bundle up — it\'s chilly out there.'
                  : current.wind.speed >= 20
                  ? '💨 High winds may affect your game today.'
                  : '🏌️ Conditions are playable. Check the forecast below.'}
              </p>
            </div>

            {/* 5-day forecast */}
            {forecast.length > 0 && (
              <div className="gt-card overflow-hidden">
                <div className="px-4 py-3 border-b border-cream-200">
                  <p className="font-semibold text-turf-800">5-Day Forecast</p>
                </div>
                {forecast.map((day) => (
                  <div key={day.dt} className="flex items-center gap-3 px-4 py-3 border-b border-cream-100 last:border-0">
                    <p className="text-turf-600 font-medium text-sm w-24 shrink-0">{formatDay(day.dt)}</p>
                    <img src={iconUrl(day.weather[0].icon)} alt="" className="w-8 h-8" />
                    <p className="text-turf-500 text-sm capitalize flex-1 truncate">{day.weather[0].description}</p>
                    {day.pop > 0.1 && (
                      <span className="text-sky-500 text-xs font-medium shrink-0">{Math.round(day.pop * 100)}%</span>
                    )}
                    <p className="text-turf-700 text-sm font-semibold shrink-0">
                      {Math.round(day.main.temp_max)}° / {Math.round(day.main.temp_min)}°
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </PageWrapper>
    </>
  )
}
