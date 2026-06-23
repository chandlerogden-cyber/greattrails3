# Great Trail Golf Club — PWA

Mobile-first Progressive Web App for [Great Trail Golf Course](https://greattrailgc.com), Minerva OH.

## Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env.local
# Fill in your keys (see below)
```

### 3. Set up Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase-setup.sql`
3. Copy your **Project URL** and **anon public** key into `.env.local`

### 4. Get OpenWeatherMap key (free)
1. Sign up at [openweathermap.org](https://openweathermap.org/api)
2. Go to API Keys, copy your key into `.env.local`
3. Enable **One Call API 3.0** in your account

### 5. Get Google Maps Embed key (free)
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Enable **Maps Embed API**
3. Create an API key restricted to your domain
4. Add to `.env.local`

### 6. Update booking URLs
In `.env.local`, set the correct URLs for:
- `VITE_TEE_TIME_URL` — Your Club Caddie booking link
- `VITE_LODGING_URL` — Your Cloudbeds booking link

### 7. Run dev server
```bash
npm run dev
```

### 8. Build for production
```bash
npm run build
npm run preview  # Test the PWA locally
```

## Deploy

### Vercel (recommended)
```bash
npm i -g vercel
vercel
# Set env vars in Vercel dashboard
```

### Netlify
```bash
npm run build
# Drag the `dist/` folder to netlify.com/drop
```

## iOS "Add to Home Screen"

1. Open the app in Safari on iPhone
2. Tap the Share icon
3. Tap "Add to Home Screen"
4. The app icon and name appear on the home screen

## App Icons

Replace the placeholder icons in `public/icons/`:
- `icon-192.png` — 192×192px
- `icon-512.png` — 512×512px

Use the Great Trail logo with a `#1a3a2a` (turf green) background.

## Project Structure

```
src/
├── context/AuthContext.tsx   # Supabase auth state
├── lib/supabase.ts           # DB client + TypeScript types
├── components/layout/        # BottomNav, TopBar, PageWrapper
└── pages/                    # One file per screen
```

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `VITE_SUPABASE_URL` | ✅ | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | ✅ | Supabase anon/public key |
| `VITE_OPENWEATHER_API_KEY` | ✅ | OpenWeatherMap API key |
| `VITE_GOOGLE_MAPS_EMBED_KEY` | Optional | Google Maps embed key |
| `VITE_TEE_TIME_URL` | ✅ | Club Caddie booking URL |
| `VITE_LODGING_URL` | ✅ | Cloudbeds booking URL |
