export interface Property {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  contact: {
    phone: string;
    email?: string;
  };
  officeHours?: string;
  units: UnitType[];
  pricing: {
    displayText: string;
    startingAt?: number;
  };
  amenities: Amenity[];
  petPolicy: {
    allowed: boolean;
    maxPets?: number;
    details: string;
  };
  incomeRestricted: boolean;
  incomeDetails?: string;
  applicationFee: number;
  depositInfo: string;
  leaseTerms: string;
  walkScore?: number;
  bikeScore?: number;
  transitInfo?: string;
  schoolDistrict?: string[];
  images: PropertyImage[];
  highlights: string[];
  zillowUrl?: string;
}

export interface UnitType {
  bedrooms: number; // 0 = studio
  bathrooms: number;
  sqft?: number;
  label: string;
  hasWasherDryer?: boolean;
}

export interface Amenity {
  name: string;
  icon: string; // Lucide icon name
  category: 'unit' | 'community' | 'location';
}

export interface PropertyImage {
  src: string;
  alt: string;
}
