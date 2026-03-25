import { Property } from '@/types/property';

export const properties: Property[] = [
  {
    slug: 'hawthorne-villa',
    name: 'Hawthorne Villa',
    tagline: 'Affordable studio living in the heart of Tigard',
    description:
      'Hawthorne Villa offers cozy studio apartments in a quiet Tigard neighborhood. This income-restricted community provides comfortable, top-level apartment living with on-site management and convenient amenities. Water, sewer, and garbage are included in your rent so you can budget with confidence.',
    address: {
      street: '',
      city: 'Tigard',
      state: 'OR',
      zip: '',
    },
    contact: {
      phone: '503-253-3525',
    },
    officeHours: 'Mon-Fri 7:00 AM - 3:30 PM',
    units: [
      {
        bedrooms: 0,
        bathrooms: 1,
        label: 'Studio',
      },
    ],
    pricing: {
      displayText: 'Call for current rates and availability',
    },
    amenities: [
      { name: 'Water/Sewer/Garbage Included', icon: 'droplets', category: 'unit' },
      { name: 'On-Site Laundry', icon: 'wash', category: 'community' },
      { name: 'Off-Street Parking', icon: 'car', category: 'community' },
      { name: 'On-Site Management', icon: 'user-check', category: 'community' },
      { name: 'Top Level Apartment', icon: 'building', category: 'unit' },
    ],
    petPolicy: {
      allowed: false,
      details: 'No pets allowed. Service animals with proper documentation are welcome.',
    },
    incomeRestricted: true,
    incomeDetails:
      'Income-restricted under tax credit program. Income limits: 1 person $52,440, 2 people $59,940, 3 people $67,440.',
    applicationFee: 55,
    depositInfo: 'Contact office for deposit details',
    leaseTerms: 'Contact office for lease terms',
    schoolDistrict: ['Tigard-Tualatin School District'],
    images: [
      { src: '/images/properties/hawthorne-villa/exterior-1.jpg', alt: 'Hawthorne Villa exterior view' },
      { src: '/images/properties/hawthorne-villa/exterior-2.jpg', alt: 'Hawthorne Villa building exterior' },
      { src: '/images/properties/hawthorne-villa/exterior-3.jpg', alt: 'Hawthorne Villa grounds' },
      { src: '/images/properties/hawthorne-villa/studio-1.jpg', alt: 'Studio apartment overview' },
      { src: '/images/properties/hawthorne-villa/studio-2.jpg', alt: 'Studio apartment living area' },
      { src: '/images/properties/hawthorne-villa/kitchen-1.jpg', alt: 'Studio kitchen' },
      { src: '/images/properties/hawthorne-villa/living-room-1.jpg', alt: 'Studio living room' },
      { src: '/images/properties/hawthorne-villa/bedroom-1.jpg', alt: 'Studio sleeping area' },
      { src: '/images/properties/hawthorne-villa/bedroom-2.jpg', alt: 'Studio bedroom view' },
      { src: '/images/properties/hawthorne-villa/bedroom-3.jpg', alt: 'Studio bedroom detail' },
    ],
    highlights: [
      'Income-restricted affordable housing',
      'Water, sewer, and garbage included',
      'On-site laundry and management',
      'Quiet Tigard neighborhood',
      'Top level apartment',
      'Application fee $55 per adult 18+',
    ],
    zillowUrl: 'https://www.zillow.com/b/hawthorne-villa-tigard-or-5jBSfk/',
  },

  {
    slug: 'pinewood-station',
    name: 'Pinewood Station',
    tagline: 'Comfortable apartments near the MAX Blue Line in East Portland',
    description:
      'Pinewood Station is a well-maintained apartment community on East Burnside in Portland. Choose from spacious one-bedroom and two-bedroom floor plans with modern electric appliances and plenty of natural light. Cool off in the heated seasonal pool or enjoy easy access to the MAX Blue Line for your daily commute. Water, sewer, and garbage are included.',
    address: {
      street: '16300 E Burnside Street',
      city: 'Portland',
      state: 'OR',
      zip: '97233',
    },
    contact: {
      phone: '503-253-3525',
    },
    officeHours: 'Mon-Fri 9:00 AM - 5:00 PM',
    units: [
      {
        bedrooms: 1,
        bathrooms: 1,
        label: '1 Bed / 1 Bath',
      },
      {
        bedrooms: 2,
        bathrooms: 1,
        label: '2 Bed / 1 Bath',
      },
    ],
    pricing: {
      displayText: 'Call for current rates and availability',
    },
    amenities: [
      { name: 'Heated Seasonal Pool', icon: 'waves', category: 'community' },
      { name: 'On-Site Laundry', icon: 'wash', category: 'community' },
      { name: 'Off-Street Parking', icon: 'car', category: 'community' },
      { name: 'Water/Sewer/Garbage Included', icon: 'droplets', category: 'unit' },
      { name: 'Electric Appliances', icon: 'plug', category: 'unit' },
      { name: 'Garbage Disposal', icon: 'trash-2', category: 'unit' },
      { name: 'Patio (Ground Floor)', icon: 'fence', category: 'unit' },
      { name: 'Near MAX Blue Line', icon: 'train', category: 'location' },
    ],
    petPolicy: {
      allowed: false,
      details: 'No pets allowed.',
    },
    incomeRestricted: false,
    applicationFee: 60,
    depositInfo: 'Contact office for deposit details',
    leaseTerms: 'Contact office for lease terms',
    transitInfo: 'Near MAX Blue Line light rail',
    images: [
      { src: '/images/properties/pinewood-station/exterior-sign-1.jpg', alt: 'Pinewood Station sign' },
      { src: '/images/properties/pinewood-station/kitchen-1.jpg', alt: 'Apartment kitchen' },
      { src: '/images/properties/pinewood-station/kitchen-2.jpg', alt: 'Kitchen with appliances' },
      { src: '/images/properties/pinewood-station/bedroom-1.jpg', alt: 'Spacious bedroom' },
      { src: '/images/properties/pinewood-station/family-room-1.jpg', alt: 'Family room' },
      { src: '/images/properties/pinewood-station/bathroom-1.jpg', alt: 'Bathroom' },
      { src: '/images/properties/pinewood-station/interior-1.jpg', alt: 'Interior view' },
      { src: '/images/properties/pinewood-station/interior-2.jpg', alt: 'Interior living space' },
      { src: '/images/properties/pinewood-station/interior-3.jpg', alt: 'Interior detail' },
      { src: '/images/properties/pinewood-station/interior-4.jpg', alt: 'Interior overview' },
    ],
    highlights: [
      'Heated seasonal swimming pool',
      'Near MAX Blue Line for easy commuting',
      'Water, sewer, and garbage included',
      'Electric appliances and garbage disposal',
      'Patio available on ground floor units',
      'Application fee $60 per adult 18+',
    ],
    zillowUrl: 'https://www.zillow.com/apartments/portland-or/pinewood-station-apartments/5Xyry8/',
  },

  {
    slug: 'valley-oaks',
    name: 'Valley Oaks',
    tagline: 'Pet-friendly two-bedroom apartments in Beaverton',
    description:
      'Valley Oaks is a welcoming apartment community on SW 170th Ave in Beaverton. These spacious two-bedroom, one-bathroom apartments are just a mile from the MAX light rail and walking distance to shopping, restaurants, and banks. Pets are welcome here, and water, sewer, and garbage are included in your rent. Ask about our move-in special!',
    address: {
      street: '3425 SW 170th Ave',
      city: 'Beaverton',
      state: 'OR',
      zip: '97003',
    },
    contact: {
      phone: '503-848-7749',
    },
    units: [
      {
        bedrooms: 2,
        bathrooms: 1,
        label: '2 Bed / 1 Bath',
      },
    ],
    pricing: {
      displayText: '$1,495/month',
      startingAt: 1495,
    },
    amenities: [
      { name: 'Water/Sewer/Garbage Included', icon: 'droplets', category: 'unit' },
      { name: 'On-Site Laundry', icon: 'wash', category: 'community' },
      { name: 'Off-Street Parking', icon: 'car', category: 'community' },
      { name: 'Near MAX Light Rail', icon: 'train', category: 'location' },
      { name: 'Walking Distance to Shopping', icon: 'shopping-bag', category: 'location' },
      { name: 'Pet Friendly', icon: 'paw-print', category: 'community' },
    ],
    petPolicy: {
      allowed: true,
      maxPets: 2,
      details: 'Up to two approved pets per unit. Additional pet deposits and fees apply.',
    },
    incomeRestricted: false,
    applicationFee: 55,
    depositInfo: '$1,000 - $2,000 security deposit',
    leaseTerms: 'Contact office for lease terms',
    transitInfo: '1 mile to Merlo 158th Ave MAX station',
    schoolDistrict: ['Barnes Elementary', 'Meadow Park Middle', 'Westview High'],
    images: [
      { src: '/images/properties/valley-oaks/exterior-1.jpg', alt: 'Valley Oaks exterior' },
      { src: '/images/properties/valley-oaks/exterior-2.jpg', alt: 'Valley Oaks building' },
      { src: '/images/properties/valley-oaks/kitchen-1.jpg', alt: 'Kitchen' },
      { src: '/images/properties/valley-oaks/kitchen-2.jpg', alt: 'Kitchen with appliances' },
      { src: '/images/properties/valley-oaks/kitchen-3.jpg', alt: 'Kitchen dining area' },
      { src: '/images/properties/valley-oaks/living-room-1.jpg', alt: 'Living room' },
      { src: '/images/properties/valley-oaks/living-room-2.jpg', alt: 'Living room view' },
      { src: '/images/properties/valley-oaks/living-room-3.jpg', alt: 'Living area' },
      { src: '/images/properties/valley-oaks/bedroom-1.jpg', alt: 'Bedroom' },
      { src: '/images/properties/valley-oaks/bedroom-2.jpg', alt: 'Second bedroom view' },
      { src: '/images/properties/valley-oaks/bathroom-1.jpg', alt: 'Bathroom' },
      { src: '/images/properties/valley-oaks/bathroom-2.jpg', alt: 'Bathroom detail' },
      { src: '/images/properties/valley-oaks/laundry-room-1.jpg', alt: 'On-site laundry room' },
    ],
    highlights: [
      'Half off first month\'s rent (limited time)',
      'Pets welcome — up to 2 per unit',
      'Water, sewer, and garbage included',
      '1 mile to MAX light rail',
      'Walking distance to shopping and dining',
      '$1,495/month for a 2-bedroom',
    ],
    zillowUrl: 'https://www.zillow.com/apartments/beaverton-or/valley-oaks-apartments/63fCqQ/',
  },

  {
    slug: 'burnside-firs',
    name: 'Burnside Firs',
    tagline: 'Spacious townhomes with washer/dryer on East Burnside',
    description:
      'Burnside Firs offers two-bedroom, one-and-a-half-bath townhomes on East Burnside in Portland. Each unit comes with a washer and dryer included, so you never have to leave home to do laundry. Enjoy assigned off-street parking and easy access to the MAX Blue Line. Water, sewer, and garbage are included in your rent.',
    address: {
      street: '17440 E. Burnside St.',
      city: 'Portland',
      state: 'OR',
      zip: '97233',
    },
    contact: {
      phone: '503-253-3525',
    },
    officeHours: 'By appointment only. Office located at 16300 E Burnside Street (Pinewood Station).',
    units: [
      {
        bedrooms: 2,
        bathrooms: 1.5,
        label: '2 Bed / 1.5 Bath Townhouse',
        hasWasherDryer: true,
      },
    ],
    pricing: {
      displayText: '$1,550/month',
      startingAt: 1550,
    },
    amenities: [
      { name: 'Washer/Dryer in Unit', icon: 'wash', category: 'unit' },
      { name: 'Water/Sewer/Garbage Included', icon: 'droplets', category: 'unit' },
      { name: 'Assigned Off-Street Parking', icon: 'car', category: 'community' },
      { name: 'Townhouse Style', icon: 'home', category: 'unit' },
      { name: 'Near MAX Blue Line', icon: 'train', category: 'location' },
      { name: 'No Smoking Community', icon: 'ban', category: 'community' },
    ],
    petPolicy: {
      allowed: false,
      details: 'No pets allowed. No smoking.',
    },
    incomeRestricted: false,
    applicationFee: 55,
    depositInfo: 'Deposit varies based on screening results',
    leaseTerms: '1 year lease required',
    transitInfo: 'Near MAX Blue Line light rail',
    images: [
      { src: '/images/properties/burnside-firs/exterior-1.jpg', alt: 'Burnside Firs exterior' },
      { src: '/images/properties/burnside-firs/exterior-2.jpg', alt: 'Burnside Firs building' },
      { src: '/images/properties/burnside-firs/exterior-3.jpg', alt: 'Burnside Firs grounds' },
      { src: '/images/properties/burnside-firs/exterior-sign-1.jpg', alt: 'Burnside Firs sign' },
      { src: '/images/properties/burnside-firs/kitchen-1.jpg', alt: 'Townhouse kitchen' },
      { src: '/images/properties/burnside-firs/living-room-1.jpg', alt: 'Townhouse living room' },
      { src: '/images/properties/burnside-firs/bedroom-1.jpg', alt: 'Townhouse bedroom' },
      { src: '/images/properties/burnside-firs/bathroom-1.jpg', alt: 'Full bathroom' },
      { src: '/images/properties/burnside-firs/bathroom-2.jpg', alt: 'Half bathroom' },
      { src: '/images/properties/burnside-firs/laundry-1.jpg', alt: 'In-unit washer and dryer' },
      { src: '/images/properties/burnside-firs/backyard-1.jpg', alt: 'Townhouse backyard' },
    ],
    highlights: [
      'Washer and dryer included in every unit',
      'Townhouse-style living',
      'Water, sewer, and garbage included',
      'Assigned off-street parking',
      'Near MAX Blue Line',
      '1 year lease required',
    ],
  },

  {
    slug: 'cedar-terrace',
    name: 'Cedar Terrace',
    tagline: 'Townhouse-style living near George Fox University in Newberg',
    description:
      'Cedar Terrace offers one, two, and three-bedroom townhouse-style apartments in the heart of Newberg. With a Walk Score of 76 and a Bike Score of 90, you can easily get around town on foot or by bike. Larger three-bedroom units include a washer and dryer, while a central laundry facility is available for other units. Water, sewer, and garbage are included.',
    address: {
      street: '704 North Elliott Road',
      city: 'Newberg',
      state: 'OR',
      zip: '97132',
    },
    contact: {
      phone: '503-253-3525',
    },
    units: [
      {
        bedrooms: 1,
        bathrooms: 1,
        sqft: 650,
        label: '1 Bed / 1 Bath Loft',
      },
      {
        bedrooms: 2,
        bathrooms: 1.5,
        sqft: 850,
        label: '2 Bed / 1.5 Bath Townhouse',
      },
      {
        bedrooms: 3,
        bathrooms: 1.5,
        sqft: 1000,
        label: '3 Bed / 1.5 Bath Townhouse',
        hasWasherDryer: true,
      },
    ],
    pricing: {
      displayText: 'Call for current rates and availability',
    },
    amenities: [
      { name: 'Water/Sewer/Garbage Included', icon: 'droplets', category: 'unit' },
      { name: 'W/D in 3BR Units', icon: 'wash', category: 'unit' },
      { name: 'Central Laundry Facility', icon: 'wash', category: 'community' },
      { name: 'Electric Heating', icon: 'thermometer', category: 'unit' },
      { name: 'Dishwasher', icon: 'utensils', category: 'unit' },
      { name: 'Garbage Disposal', icon: 'trash-2', category: 'unit' },
      { name: 'Refrigerator', icon: 'refrigerator', category: 'unit' },
      { name: 'Townhouse Style', icon: 'home', category: 'unit' },
      { name: 'Near George Fox University', icon: 'graduation-cap', category: 'location' },
      { name: 'Near Hwy 99W', icon: 'route', category: 'location' },
    ],
    petPolicy: {
      allowed: false,
      details: 'Contact office for pet policy details.',
    },
    incomeRestricted: false,
    applicationFee: 55,
    depositInfo: 'Contact office for deposit details',
    leaseTerms: '12 month lease',
    walkScore: 76,
    bikeScore: 90,
    transitInfo: 'Near Hwy 99W',
    schoolDistrict: ['Mabel Rush Elementary', 'Mountain View Middle', 'Newberg Senior High'],
    images: [],
    highlights: [
      'Walk Score 76, Bike Score 90',
      'Townhouse-style floor plans',
      'Washer/dryer in 3-bedroom units',
      'Central laundry facility (3 washers/3 dryers)',
      'Near George Fox University',
      'Water, sewer, and garbage included',
    ],
    zillowUrl: 'https://www.zillow.com/apartments/newberg-or/cedar-terrace-apartments/CkBgpj/',
  },

  {
    slug: 'canby-townhomes',
    name: 'Canby Townhomes',
    tagline: 'Roomy townhomes with in-unit laundry in downtown Canby',
    description:
      'Canby Townhomes is a 35-unit community in the heart of downtown Canby. Every unit is a two-bedroom, one-and-a-half-bath townhouse with 1,100 square feet of living space. Bedrooms and the full bath are upstairs, with the kitchen, half bath, and family room downstairs. Each unit includes a washer and dryer so you can do laundry on your own schedule.',
    address: {
      street: '164 NE 4th Avenue',
      city: 'Canby',
      state: 'OR',
      zip: '97013',
    },
    contact: {
      phone: '503-266-9207',
    },
    units: [
      {
        bedrooms: 2,
        bathrooms: 1.5,
        sqft: 1100,
        label: '2 Bed / 1.5 Bath Townhouse',
        hasWasherDryer: true,
      },
    ],
    pricing: {
      displayText: '$1,500/month',
      startingAt: 1500,
    },
    amenities: [
      { name: 'Washer/Dryer in Unit', icon: 'wash', category: 'unit' },
      { name: 'Townhouse Style', icon: 'home', category: 'unit' },
      { name: 'Downtown Canby Location', icon: 'map-pin', category: 'location' },
      { name: '1,100 Sq Ft', icon: 'maximize', category: 'unit' },
    ],
    petPolicy: {
      allowed: false,
      details: 'No pets allowed. Emotional support animals with proper documentation are welcome.',
    },
    incomeRestricted: false,
    applicationFee: 60,
    depositInfo: '$1,500 security deposit',
    leaseTerms: 'Contact office for lease terms',
    images: [
      { src: '/images/properties/canby-townhomes/exterior-1.jpg', alt: 'Canby Townhomes exterior' },
      { src: '/images/properties/canby-townhomes/exterior-2.jpg', alt: 'Canby Townhomes building' },
      { src: '/images/properties/canby-townhomes/exterior-3.jpg', alt: 'Canby Townhomes grounds' },
      { src: '/images/properties/canby-townhomes/exterior-4.jpg', alt: 'Canby Townhomes entrance' },
      { src: '/images/properties/canby-townhomes/kitchen-1.jpg', alt: 'Townhouse kitchen' },
      { src: '/images/properties/canby-townhomes/kitchen-2.jpg', alt: 'Kitchen with appliances' },
      { src: '/images/properties/canby-townhomes/living-room-1.jpg', alt: 'Downstairs family room' },
      { src: '/images/properties/canby-townhomes/loft-1.jpg', alt: 'Upstairs loft area' },
      { src: '/images/properties/canby-townhomes/bedroom-1.jpg', alt: 'Primary bedroom' },
      { src: '/images/properties/canby-townhomes/bedroom-2.jpg', alt: 'Second bedroom' },
      { src: '/images/properties/canby-townhomes/bedroom-3.jpg', alt: 'Bedroom detail' },
      { src: '/images/properties/canby-townhomes/bathroom-1.jpg', alt: 'Full upstairs bathroom' },
    ],
    highlights: [
      'Washer and dryer in every unit',
      '1,100 sq ft townhouse layout',
      'Downtown Canby location',
      'Bedrooms and full bath upstairs',
      'Kitchen and family room downstairs',
      '$1,500/month',
    ],
  },

  {
    slug: 'trymax-apartments',
    name: 'Trymax Apartments',
    tagline: 'Apartments in East Portland',
    description:
      'Trymax Apartments is located on the east side of Portland. More details coming soon. Contact us for current availability and pricing.',
    address: {
      street: '',
      city: 'Portland',
      state: 'OR',
      zip: '',
    },
    contact: {
      phone: '503-253-3525',
    },
    units: [],
    pricing: {
      displayText: 'Call for current rates and availability',
    },
    amenities: [],
    petPolicy: {
      allowed: false,
      details: 'Contact office for pet policy.',
    },
    incomeRestricted: false,
    applicationFee: 0,
    depositInfo: 'Contact office for deposit details',
    leaseTerms: 'Contact office for lease terms',
    images: [
      { src: '/images/properties/trymax-apartments/exterior-1.jpg', alt: 'Trymax Apartments exterior' },
      { src: '/images/properties/trymax-apartments/exterior-2.jpg', alt: 'Trymax Apartments building' },
      { src: '/images/properties/trymax-apartments/exterior-3.jpg', alt: 'Trymax Apartments view' },
      { src: '/images/properties/trymax-apartments/exterior-4.jpg', alt: 'Trymax Apartments grounds' },
      { src: '/images/properties/trymax-apartments/exterior-5.jpg', alt: 'Trymax Apartments entrance' },
      { src: '/images/properties/trymax-apartments/kitchen-1.jpg', alt: 'Kitchen' },
      { src: '/images/properties/trymax-apartments/kitchen-2.jpg', alt: 'Kitchen with appliances' },
      { src: '/images/properties/trymax-apartments/bedroom-1.jpg', alt: 'Bedroom' },
      { src: '/images/properties/trymax-apartments/bedroom-2.jpg', alt: 'Second bedroom' },
      { src: '/images/properties/trymax-apartments/bathroom-1.jpg', alt: 'Bathroom' },
      { src: '/images/properties/trymax-apartments/laundry-1.jpg', alt: 'Laundry area' },
    ],
    highlights: [
      'East Portland location',
      'More details coming soon',
    ],
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

export function getAllPropertySlugs(): string[] {
  return properties.map((p) => p.slug);
}
