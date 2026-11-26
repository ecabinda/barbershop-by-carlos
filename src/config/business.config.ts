/**
 * BUSINESS CONFIGURATION — BARBERSHOP BY CARLOS
 * 
 * Centralized business configuration for Barbershop By Carlos.
 * All commercial details, contact information, hours, service catalog,
 * and review data are maintained here for easy updates without touching codebase logic.
 */

export interface ServiceItem {
  id: string;
  nameKey: string;
  descKey: string;
  image: string;
  category: 'hair' | 'beard' | 'combo' | 'styling';
  priceConfirmed: boolean;
  price?: string;
  durationMinutes?: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  source: 'Google';
}

export interface GalleryPhoto {
  id: string;
  url: string;
  titleKey: string;
  category: 'haircuts' | 'fades' | 'beards' | 'the-barbershop';
  isOfficialShopPhoto?: boolean;
}

export const BUSINESS_CONFIG = {
  name: 'Barbershop – By Carlos',
  shortName: 'By Carlos',
  tagline: 'Precision. Style. Confidence.',
  subTagline: 'Discover a refined grooming experience in the heart of Luxembourg.',
  category: 'Barbearia Premium / Luxury Barber',
  
  contact: {
    phone: '+352 621 824 048',
    phoneRaw: '+352621824048',
    whatsapp: '+352 621 824 048',
    whatsappNumber: '352621824048',
    whatsappBaseUrl: 'https://wa.me/352621824048',
    email: '', // Not provided by business yet
  },

  location: {
    street: '14 Rue des Bains',
    postalCode: '1212',
    locality: 'Ville-Haute',
    city: 'Luxembourg',
    country: 'Luxembourg',
    countryCode: 'LU',
    fullAddress: '14 Rue des Bains, 1212 Ville-Haute, Luxembourg',
    coordinates: {
      lat: 49.6128,
      lng: 6.1296,
    },
    googleMapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Barbershop+By+Carlos+14+Rue+des+Bains+1212+Luxembourg',
    googleDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=14+Rue+des+Bains+1212+Luxembourg',
  },

  rating: {
    score: '5.0',
    maxScore: '5.0',
    totalReviews: 12,
    platform: 'Google',
    badgeText: '5.0 Google Rating · Luxembourg City',
  },

  salonkee: {
    enabled: false, // Set to true once confirmed by Carlos with the official URL
    url: '', // Unconfirmed by owner. Keep disabled/hidden per requirements.
    infoNoticeKey: 'salonkee.notice',
  },

  openingHours: {
    isConfirmed: false, // Per prompt: do NOT invent weekly hours.
    noteKey: 'hours.contactNotice',
    timezone: 'Europe/Luxembourg',
  },

  socialMedia: {
    instagram: '', // Leave empty until confirmed by Carlos
    facebook: '',
    tiktok: '',
  },

  services: [
    {
      id: 'classic-haircut',
      nameKey: 'services.classicHaircut.name',
      descKey: 'services.classicHaircut.desc',
      image: '/images/barbershop/n-ryAobBzlAORG9jy6bM4wd-sm--opt.webp',
      category: 'hair',
      priceConfirmed: false,
    },
    {
      id: 'skin-fade',
      nameKey: 'services.skinFade.name',
      descKey: 'services.skinFade.desc',
      image: '/images/barbershop/n-ryAobBzlAORzRB4jbM4wd-sm--opt.webp',
      category: 'hair',
      priceConfirmed: false,
    },
    {
      id: 'beard-trim',
      nameKey: 'services.beardTrim.name',
      descKey: 'services.beardTrim.desc',
      image: '/images/barbershop/n-ryAobBzlAOWZ9JPYbM4wd-sm--opt.webp',
      category: 'beard',
      priceConfirmed: false,
    },
    {
      id: 'haircut-beard',
      nameKey: 'services.haircutBeard.name',
      descKey: 'services.haircutBeard.desc',
      image: '/images/barbershop/n-ryAobBzlAOYzvRRWbM4wd-sm--opt.webp',
      category: 'combo',
      priceConfirmed: false,
    },
    {
      id: 'styling-grooming',
      nameKey: 'services.stylingGrooming.name',
      descKey: 'services.stylingGrooming.desc',
      image: '/images/barbershop/n-ryAobBzlAOyNNJOYbM4wd-sm--opt.webp',
      category: 'styling',
      priceConfirmed: false,
    },
  ] as ServiceItem[],

  /**
   * Exact 3 real Google reviews provided by client.
   * Do NOT invent extra reviews.
   */
  reviews: [
    {
      id: 'rev-1',
      author: 'Fedor De Toffol',
      rating: 5,
      text: 'Amazing barber always gets me as perfect as it can get.',
      date: 'Google Review',
      source: 'Google',
    },
    {
      id: 'rev-2',
      author: 'Matheus Rodrigues',
      rating: 5,
      text: 'Very central with great service, highly recommend!',
      date: 'Google Review',
      source: 'Google',
    },
    {
      id: 'rev-3',
      author: 'Robin Schödler',
      rating: 5,
      text: 'Barbearia incrível!!',
      date: 'Google Review',
      source: 'Google',
    },
  ] as ReviewItem[],

  gallery: [
    {
      id: 'gal-shop-1',
      url: '/images/barbershop/n-ryAobBzlAOEwVnD6bM4wd-lg--opt.webp',
      titleKey: 'gallery.shopInterior',
      category: 'the-barbershop',
      isOfficialShopPhoto: true,
    },
    {
      id: 'gal-hair-1',
      url: '/images/barbershop/n-ryAobBzlAORG9jy6bM4wd-sm--opt.webp',
      titleKey: 'gallery.classicPrecision',
      category: 'haircuts',
      isOfficialShopPhoto: true,
    },
    {
      id: 'gal-fade-1',
      url: '/images/barbershop/n-ryAobBzlAORzRB4jbM4wd-sm--opt.webp',
      titleKey: 'gallery.cleanFade',
      category: 'fades',
      isOfficialShopPhoto: true,
    },
    {
      id: 'gal-beard-1',
      url: '/images/barbershop/n-ryAobBzlAOWZ9JPYbM4wd-sm--opt.webp',
      titleKey: 'gallery.beardSculpting',
      category: 'beards',
      isOfficialShopPhoto: true,
    },
    {
      id: 'gal-combo-1',
      url: '/images/barbershop/n-ryAobBzlAOYzvRRWbM4wd-sm--opt.webp',
      titleKey: 'gallery.completeMakeover',
      category: 'haircuts',
      isOfficialShopPhoto: true,
    },
    {
      id: 'gal-style-1',
      url: '/images/barbershop/n-ryAobBzlAOyNNJOYbM4wd-sm--opt.webp',
      titleKey: 'gallery.tailoredStyling',
      category: 'fades',
      isOfficialShopPhoto: true,
    },
    {
      id: 'gal-shop-2',
      url: '/images/barbershop/n-ryAobBzlAOyoA4dZbM4wd-sm--opt.webp',
      titleKey: 'gallery.barberDetail',
      category: 'the-barbershop',
      isOfficialShopPhoto: true,
    },
  ] as GalleryPhoto[],

  faqs: [
    {
      id: 'faq-1',
      questionKey: 'faq.q1',
      answerKey: 'faq.a1',
    },
    {
      id: 'faq-2',
      questionKey: 'faq.q2',
      answerKey: 'faq.a2',
    },
    {
      id: 'faq-3',
      questionKey: 'faq.q3',
      answerKey: 'faq.a3',
    },
    {
      id: 'faq-4',
      questionKey: 'faq.q4',
      answerKey: 'faq.a4',
    },
    {
      id: 'faq-5',
      questionKey: 'faq.q5',
      answerKey: 'faq.a5',
    },
    {
      id: 'faq-6',
      questionKey: 'faq.q6',
      answerKey: 'faq.a6',
    },
  ],
};
