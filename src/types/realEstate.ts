export type ListingIntent = 'buy' | 'rent';

export type CityLocation = 'Mumbai' | 'Thane' | 'Navi Mumbai' | 'Pune' | 'Bengaluru';

export type PropertyCategory =
  | '1 BHK Apartment'
  | '2 BHK Apartment'
  | '3 BHK Apartment'
  | 'Luxury Penthouse'
  | 'Independent Villa'
  | 'Residential Plot'
  | 'Commercial Office'
  | 'Retail Shop'
  | 'Gated Community Home';

export type PossessionStatus = 'Ready to Move' | 'Under Construction' | 'New Launch';

export type FurnishingType = 'Fully Furnished' | 'Semi-Furnished' | 'Unfurnished' | 'Bare Shell';

export interface FloorPlanRoom {
  label: string;
  dimensions: string;
  areaSqFt: number;
}

export interface NearbyFacility {
  name: string;
  category: 'Transit' | 'Healthcare' | 'Education' | 'Lifestyle';
  distance: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  intent: ListingIntent;
  category: PropertyCategory;
  city: CityLocation;
  microMarket: string;
  priceInr: number; // Total price for buy, monthly rent for rent
  securityDepositInr?: number;
  availableFrom?: string;
  bedrooms: number; // 0 for plot/commercial/retail
  bathrooms: number;
  carpetAreaSqFt: number;
  builtUpAreaSqFt: number;
  possessionStatus: PossessionStatus;
  furnishing: FurnishingType;
  facing: string;
  floorInfo: string;
  parkingSlots: number;
  reraReference: string; // Clearly labeled as demo reference
  featured: boolean;
  isGatedCommunity?: boolean;
  listedAt: string; // ISO date for sorting newest
  images: string[];
  summary: string;
  description: string;
  amenities: string[];
  floorPlanRooms: FloorPlanRoom[];
  nearby: NearbyFacility[];
  agentId: string;
}

export type ProjectPhase = 'Upcoming' | 'Ongoing' | 'Completed';

export interface Project {
  id: string;
  slug: string;
  name: string;
  city: CityLocation;
  microMarket: string;
  phase: ProjectPhase;
  configurations: string;
  priceRangeLabel: string;
  possessionLabel: string;
  landParcelAcres: string;
  totalUnits: number;
  reraReference: string;
  image: string;
  tagline: string;
  description: string;
  highlights: string[];
}

export interface Agent {
  id: string;
  name: string;
  initials: string;
  role: string;
  specialisation: string;
  cities: CityLocation[];
  experienceYears: number;
  languages: string[];
  transactionsLabel: string;
  phone: string;
  email: string;
  bio: string;
  accentTone: 'navy' | 'bronze' | 'slate';
}

export interface MarketArticle {
  id: string;
  title: string;
  category: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  image: string;
  keyTakeaways: string[];
  body: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: CityLocation;
  propertyType: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
