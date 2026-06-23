// ─────────────────────────────────────────────────────────────────────────────
// GREAT TRAIL GOLF CLUB — Central Course Configuration
// All course info, links, and image URLs live here.
// Update this file instead of hunting through components.
// ─────────────────────────────────────────────────────────────────────────────

export const COURSE = {
  name: 'Great Trail Golf Course',
  shortName: 'Great Trail',
  tagline: 'Golf · Dine · Stay · Celebrate',
  location: 'Minerva, Ohio',
  phone: '3308686770',
  phoneDisplay: '(330) 868-6770',
  email: 'info@greattrailgc.com',
  address: '10154 Great Trail Drive',
  cityStateZip: 'Minerva, OH 44657',
  fullAddress: '10154 Great Trail Drive, Minerva, OH 44657',
  hours: '7 Days a Week · 7am – 8pm',
  mapsUrl: 'https://maps.app.goo.gl/2A5YUax1jgf5mENY9',
  facebook: 'https://www.facebook.com/profile.php?id=100063539021967',
  instagram: 'https://www.instagram.com/greattrailgolfcourse',
  website: 'https://greattrailgc.com',
}

export const BOOKING = {
  teeTime: import.meta.env.VITE_TEE_TIME_URL || 'https://greattrailgc.com/book-tee-time/',
  lodging: import.meta.env.VITE_LODGING_URL || 'https://greattrailgc.com/book-room-suite/',
  eventInquiry: 'https://greattrailgc.com/weddings-events/event-inquiry/',
}

export const IMAGES = {
  logo: 'https://greattrailgc.com/wp-content/uploads/2026/03/Great-Trail-Golf-Course-no-Ring-WHITE-Background-for-Website.png',
  logoFavicon: 'https://i0.wp.com/greattrailgc.com/wp-content/uploads/2025/09/Great-Trails-Golf-Course-LOGO-fav-scaled.png?fit=267%2C270&ssl=1',
  heroHome: 'https://greattrailgc.com/wp-content/uploads/2025/11/svgviewer-png-output4.png',
  course1: 'https://greattrailgc.com/wp-content/uploads/2025/11/svgviewer-png-output4.png',
  lodgingHero: 'https://greattrailgc.com/wp-content/uploads/2026/04/The-Inn_4-scaled.jpg',
  lodgingInterior: 'https://greattrailgc.com/wp-content/uploads/2025/09/51667451870488_18322101547182149_1735195655846888922_n-scaled.avif',
  diningHero: 'https://greattrailgc.com/wp-content/uploads/2025/12/Clubehouse_1.jpg',
  diningTeeHouse: 'https://greattrailgc.com/wp-content/uploads/2026/04/653795324_1542458927449140_9104898131528213463_n-1-scaled.avif',
  eventsHero: 'https://greattrailgc.com/wp-content/uploads/2026/04/3ec2f725-f1e1-4656-971d-b5dd2622d3ce.webp',
}
