/**
 * Centralized Business Configuration for Beach Bliss Villas, Pondicherry
 * ----------------------------------------------------------------------
 * Owners can update business name, phone, WhatsApp number, address, email,
 * social links, approved guest testimonials, and house rules here in one place.
 * Environment variables (VITE_OWNER_WHATSAPP, VITE_OWNER_PHONE, VITE_OWNER_EMAIL)
 * can also override contact details at build time without editing code.
 */

export interface AccommodationUnit {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: string;
  bedrooms: number;
  bedsLabel: string;
  bathroomsLabel: string;
  maxGuestsLabel: string;
  floorNote: string;
  image: string;
  imageAlt: string;
  secondaryImages: { src: string; alt: string }[];
  description: string;
  highlights: string[];
  listingUrl?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Living & Spaces' | 'Bedrooms' | 'Kitchen & Dining' | 'Bath & Entrance';
  unitLabel: string;
  featured?: boolean;
  aspect?: 'landscape' | 'portrait';
}

export interface AmenityGroup {
  title: string;
  description: string;
  items: {
    name: string;
    detail?: string;
    icon:
      | 'wifi'
      | 'snowflake'
      | 'tv'
      | 'utensils'
      | 'flame'
      | 'coffee'
      | 'refrigerator'
      | 'waves'
      | 'sun'
      | 'car'
      | 'bath'
      | 'shield'
      | 'wind'
      | 'sparkles'
      | 'briefcase'
      | 'paw'
      | 'door';
  }[];
}

export interface NearbyAttraction {
  id: string;
  name: string;
  category: 'Beach' | 'Dining & Culture' | 'Landmark' | 'Transit';
  distanceNote: string;
  description: string;
  position: { lat: number; lng: number };
  directionsUrl: string;
}

export interface ApprovedTestimonial {
  id: string;
  guestName: string;
  stayLabel: string;
  rating: number;
  quote: string;
  sourceLabel?: string;
}

const rawWhatsapp = (import.meta.env.VITE_OWNER_WHATSAPP as string | undefined)?.replace(/\D/g, '');
const rawPhone = (import.meta.env.VITE_OWNER_PHONE as string | undefined)?.trim();
const rawEmail = (import.meta.env.VITE_OWNER_EMAIL as string | undefined)?.trim();

const addressLine = 'Baniyan Beach Compound, 360/11, Old Pattinam Road, Kottakuppam, Puducherry, Tamil Nadu 605104, India';
const lat = 11.97004;
const lng = 79.84353;

export const propertyConfig = {
  business: {
    name: 'Beach Bliss Villas',
    fullListingTitle: 'Beach Bliss Villas | Private & Clean (Whole Place)',
    alternateName: 'Beach Bliss Villas & Luxury Homestays',
    locationShort: 'Kottakuppam, Pondicherry',
    heroEyebrow: 'Kottakuppam · Serenity Beach · Pondicherry',
    heroHeadline: 'Private coastal living, steps from Serenity Beach.',
    heroDescription:
      'Whole-place 3BHK duplex villas and coastal homestays designed for families and groups seeking quiet privacy, fresh sea breezes, and unhurried days near Auroville and White Town.',
    demonstrationNotice:
      'Concept website demonstration prepared for owner review. Photographs are sourced from public property listings and documented in IMAGE_SOURCES.md. Final rates, policies, and owner-approved imagery will be updated upon confirmation.',
  },

  contact: {
    phoneDisplay: rawPhone || '+91 80567 32468',
    phoneHref: (rawPhone || '+918056732468').replace(/\s+/g, ''),
    whatsappNumber: rawWhatsapp || '918056732468',
    whatsappDisplay: rawPhone || '+91 80567 32468',
    email: rawEmail || '',
    address: addressLine,
    streetShort: 'Baniyan Beach Compound, 360/11, Old Pattinam Road',
    cityStatePin: 'Kottakuppam, Puducherry, Tamil Nadu 605104',
    addressVerificationNote: 'Listed as 360/11 on Google/Magicpin and No. 60/11 on Justdial — confirm preferred door number with owner.',
    coordinates: { lat, lng },
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'Beach Bliss villas and luxury Homestays, Baniyan Beach Compound, Kottakuppam, Puducherry',
    )}`,
    googleMapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
    socialLinks: {
      instagram: '',
      facebook: '',
      youtube: '',
    },
  },

  checkInOut: {
    checkIn: '1:00 PM',
    checkOut: '10:30 AM',
    idRequirement: 'Valid Government ID required for all guests (Aadhaar, Passport, or Driving License). Primary guest must be 18+.',
    earlyLateNote: 'Early check-in and late check-out are subject to availability and prior confirmation.',
  },

  heroImage: {
    src: '/images/property/hero-duplex-hall.jpg',
    alt: 'Spacious duplex living hall, dining area, open kitchen pass-through, and curved staircase at Beach Bliss Villas in Kottakuppam, Pondicherry',
  },

  about: {
    eyebrow: 'About the Villa',
    heading: 'Quiet privacy along Pondicherry’s northern shore.',
    lead: 'Set inside the calm residential enclave of Baniyan Beach Compound on Old Pattinam Road, Beach Bliss Villas offers spacious whole-place 3BHK stays tucked away from town congestion yet within an easy 3 to 5 minute walk of Serenity Beach.',
    body: 'Each residence is rented as a private unit with full air-conditioned bedrooms, generous living halls, and functional kitchens suited for weekend coastal escapes, multi-generational family trips, and relaxed group stays. Because the compound sits slightly inland from the shoreline, guests enjoy steady coastal breezes and peaceful surroundings.',
    keyFacts: [
      { label: 'Stay Format', value: 'Whole-Place 3BHK Units' },
      { label: 'Beach Access', value: '3–5 Min Walk to Serenity Beach' },
      { label: 'Check-In / Out', value: '1:00 PM / 10:30 AM' },
      { label: 'Parking', value: 'Free On-Site / Basement' },
    ],
    images: [
      {
        src: '/images/property/villa-b1-entrance-evening.jpg',
        alt: 'Evening view of the private Beach Bliss Villa entrance doorway with wall signage and potted palms',
        caption: 'Private entrance with Beach Bliss Villa signage',
      },
      {
        src: '/images/property/villa-b1-living-lounge.jpg',
        alt: 'Airy living lounge with leather sofas, cane accent chairs, wooden coffee table, and vintage clock',
        caption: 'Generous family lounge and seating hall',
      },
    ],
  },

  accommodations: [
    {
      id: 'villa-b1',
      code: 'Unit B1',
      name: 'Villa B1 — 3BHK Duplex',
      subtitle: 'Private Terrace & Master Bath Jacuzzi',
      category: 'Entire Duplex Villa',
      bedrooms: 3,
      bedsLabel: '4 double beds',
      bathroomsLabel: '3.5 bathrooms (all en-suite + 1 common)',
      maxGuestsLabel: '8–10 guests',
      floorNote: 'Upper-level duplex · Stairs access',
      image: '/images/property/villa-b1-mezzanine-stairs.jpg',
      imageAlt: 'Double-height curved mezzanine staircase opening over the living hall and kitchen pass-through in Villa B1',
      secondaryImages: [
        { src: '/images/property/villa-b1-master-bedroom.jpg', alt: 'Master bedroom with teak wardrobe wall and greenery views in Villa B1' },
        { src: '/images/property/villa-b1-jacuzzi-bath.jpg', alt: 'Master bathroom with corner jacuzzi soaking tub and geyser in Villa B1' },
      ],
      description:
        'A generous 3BHK duplex designed for families and close groups. Features three attached bedrooms, a spacious living hall, two private balconies, a corner jacuzzi soaking tub in the master bathroom, and indoor stair access to an exclusive private terrace with partial coastal views.',
      highlights: [
        'Exclusive private terrace with partial beach views',
        'Corner jacuzzi soaking tub in the master bathroom',
        '2 private balconies & spacious double-height hall',
        'All 3 bedrooms air-conditioned with attached baths',
      ],
      listingUrl: 'https://www.airbnb.co.in/rooms/1844048793684050006',
    },
    {
      id: 'villa-b2',
      code: 'Unit B2',
      name: 'Villa B2 — 3BHK Coastal Homestay',
      subtitle: 'Peaceful Whole-Place Stay Near Serenity Beach',
      category: 'Entire 3BHK Unit',
      bedrooms: 3,
      bedsLabel: '4 double / king beds',
      bathroomsLabel: '2 bathrooms',
      maxGuestsLabel: '8–10 guests',
      floorNote: 'Common building terrace & parking',
      image: '/images/property/villa-b2-living-studio.jpg',
      imageAlt: 'Open-plan living hall with L-shaped sofa, marble floor, TV, and sleeping nook at Villa B2',
      secondaryImages: [
        { src: '/images/property/villa-b2-bedroom-blue.jpg', alt: 'Air-conditioned bedroom with king bed and deep blue curtains in Villa B2' },
        { src: '/images/property/villa-b2-entrance.jpg', alt: 'Daylight entrance with security gate and palm fronds' },
      ],
      description:
        'Positioned inside the quiet Kottakuppam compound just 3 to 4 minutes on foot from Serenity Beach. Offers an air-conditioned living hall with sofa and TV, three comfortable bedrooms, a kitchen equipped with basic essentials, high-speed Wi-Fi, and shared terrace access.',
      highlights: [
        'Air-conditioned bedrooms and living hall',
        'Kitchen equipped with basic cooking essentials',
        'High-speed Wi-Fi & flat-screen TV',
        'Access to 2nd-floor common terrace & basement parking',
      ],
      listingUrl: 'https://www.airbnb.co.in/rooms/1838375045584382293',
    },
    {
      id: 'beach-bliss-3',
      code: 'Unit 3',
      name: 'Beach Bliss 3 — 3BHK Beach House',
      subtitle: 'Private Terrace & Full Kitchen',
      category: 'Entire 3BHK Home',
      bedrooms: 3,
      bedsLabel: '5 beds',
      bathroomsLabel: '2 bathrooms',
      maxGuestsLabel: 'Up to 10 guests',
      floorNote: '2nd level · Lift currently unavailable (stairs)',
      image: '/images/property/villa-b3-living.jpg',
      imageAlt: 'Comfortable sofa lounge with floor lamp and wooden coffee table at Beach Bliss 3',
      secondaryImages: [
        { src: '/images/property/villa-b3-bedroom-double.jpg', alt: 'Sunlit air-conditioned bedroom with wide double bed at Beach Bliss 3' },
        { src: '/images/property/villa-b3-kitchen.jpg', alt: 'Kitchen counter with three-burner gas stove and chimney hood' },
      ],
      description:
        'A calm, naturally breezy 3BHK beach house that feels like a private home rather than a standard apartment. Includes a spacious hall, a full kitchen with stove and chimney, private terrace space, and complimentary underground parking within a 5-minute walk to the sand.',
      highlights: [
        'Fully equipped kitchen with 3-burner stove & chimney',
        'Private terrace with steady coastal breeze',
        'Quiet residential pocket away from city traffic',
        'Complimentary underground parking on premises',
      ],
      listingUrl: 'https://www.airbnb.co.in/rooms/1554138083160090261',
    },
    {
      id: 'beach-house-b5',
      code: 'Unit B5',
      name: 'Beach House B5 — 3BHK Group Duplex',
      subtitle: 'Spacious Layout for Larger Families & Groups',
      category: 'Entire Group Duplex',
      bedrooms: 3,
      bedsLabel: '6 double beds (2 per room)',
      bathroomsLabel: '3 attached bathrooms',
      maxGuestsLabel: 'Up to 15 guests',
      floorNote: 'Duplex layout · Basement parking',
      image: '/images/property/villa-b5-living.jpg',
      imageAlt: 'Large living hall with sectional sofa, coffee table, and wall-mounted TV at Beach House B5',
      secondaryImages: [
        { src: '/images/property/villa-b5-bedroom-group.jpg', alt: 'Spacious AC bedroom with twin joined double beds in Beach House B5' },
        { src: '/images/property/villa-b5-kitchen-full.jpg', alt: 'Sunlit full kitchen with gas stove, induction cooktop, and dishware in Beach House B5' },
      ],
      description:
        'Tailored for bigger family gatherings and friend groups travelling together. Every one of the three air-conditioned bedrooms features two double beds and an attached bathroom, paired with a functional full kitchen and free basement parking five minutes from the beach.',
      highlights: [
        'Two double beds in every bedroom (sleeps up to 15)',
        'All 3 bedrooms feature attached washrooms',
        'Full kitchen with gas stove, induction & cookware',
        'Wide living hall suited for group gatherings',
      ],
      listingUrl: 'https://www.airbnb.co.in/rooms/1574530289667329981',
    },
  ] as AccommodationUnit[],

  amenities: {
    eyebrow: 'Verified Amenities',
    heading: 'Thoughtful essentials for a self-contained stay.',
    subtitle:
      'Every facility listed below has been cross-verified across active public property listings. Features that vary by unit are noted clearly.',
    groups: [
      {
        title: 'Comfort & Living',
        description: 'Cool, airy interiors designed for unhurried downtime.',
        items: [
          { name: 'Air Conditioning', detail: 'Available in bedrooms & living halls (unit-specific)', icon: 'snowflake' },
          { name: 'High-Speed Wi-Fi', detail: 'Complimentary wireless internet across units', icon: 'wifi' },
          { name: 'Television & Cable', detail: 'Flat-screen TV in living area with cable channels', icon: 'tv' },
          { name: 'Ceiling Fans & Dedicated Workspace', detail: 'Natural ventilation supplemented by fans', icon: 'wind' },
        ],
      },
      {
        title: 'Full Kitchen & Dining',
        description: 'Cook family meals or slow morning coffees at home.',
        items: [
          { name: 'Equipped Kitchen', detail: 'Gas stove, chimney hood & cooking basics (varies by unit)', icon: 'flame' },
          { name: 'Refrigerator & Freezer', detail: 'For longer coastal stays and chilled beverages', icon: 'refrigerator' },
          { name: 'Cookware, Dishes & Utensils', detail: 'Ready for everyday home-style preparation', icon: 'utensils' },
          { name: 'Coffee & Tea Essentials', detail: 'Kettle / coffee & tea setup in select listings', icon: 'coffee' },
        ],
      },
      {
        title: 'Outdoors & Coast',
        description: 'Relaxed open spaces steps from the Bay of Bengal.',
        items: [
          { name: 'Walk to Serenity Beach', detail: 'Approx. 380–460 m · 3–5 minute walk', icon: 'waves' },
          { name: 'Private or Common Terrace', detail: 'Private terrace in B1/B3; shared terrace in B2', icon: 'sun' },
          { name: 'Balconies', detail: 'Two private balconies in Villa B1 duplex', icon: 'door' },
          { name: 'Free Parking on Premises', detail: 'Complimentary underground / basement parking', icon: 'car' },
        ],
      },
      {
        title: 'Bath, Care & Safety',
        description: 'Practical hospitality for peace of mind.',
        items: [
          { name: 'Attached Bathrooms & Essentials', detail: 'Toiletries, hair dryer & hot water geyser (verify per unit)', icon: 'bath' },
          { name: 'Exterior Security Cameras', detail: 'Monitored compound exterior & 24-hour security listed', icon: 'shield' },
          { name: 'Fire Extinguisher & First Aid Kit', detail: 'Basic safety equipment noted on property listings', icon: 'sparkles' },
          { name: 'Caretaker & Pet-Friendly Policy', detail: 'On-call caretaker; pets noted on Agoda (confirm before arrival)', icon: 'paw' },
        ],
      },
    ] as AmenityGroup[],
    goodToKnow: [
      {
        title: 'Swimming Pool Not Included',
        text: 'Recent Airbnb and Agoda listings explicitly note that the swimming pool is no longer leased or included with the stay. Guests may check with the owner directly if external pool access can be arranged.',
      },
      {
        title: 'Upper-Floor Stairs Access',
        text: 'Units sit on upper floors (2nd / 3rd level) and recent listings note the lift is under construction or out of service. Guests with mobility needs should confirm access before booking.',
      },
      {
        title: 'Long-Stay Electricity Note',
        text: 'For stays exceeding 3 nights in Unit B1, electricity usage may be billed separately based on meter readings. Please confirm applicable tariff details directly with the owner.',
      },
    ],
  },

  gallery: [
    {
      id: 'g-hero',
      src: '/images/property/hero-duplex-hall.jpg',
      alt: 'Wide view of the duplex living hall, dining area, open kitchen pass-through, balcony door, and curved staircase',
      title: 'Duplex Living Hall & Open Pass-Through',
      category: 'Living & Spaces',
      unitLabel: 'Main Duplex',
      featured: true,
      aspect: 'landscape',
    },
    {
      id: 'g-b1-stairs',
      src: '/images/property/villa-b1-mezzanine-stairs.jpg',
      alt: 'Double-height curved mezzanine staircase overlooking the open kitchen pass-through in Villa B1',
      title: 'Curved Mezzanine Staircase',
      category: 'Living & Spaces',
      unitLabel: 'Villa B1',
      aspect: 'portrait',
    },
    {
      id: 'g-b1-entrance-day',
      src: '/images/property/villa-b1-entrance-day.jpg',
      alt: 'Daylight entrance doorway featuring Beach Bliss Villa signage, B1 plaque, and potted palms',
      title: 'Beach Bliss Villa B1 Entrance',
      category: 'Bath & Entrance',
      unitLabel: 'Villa B1',
      aspect: 'portrait',
    },
    {
      id: 'g-b1-master',
      src: '/images/property/villa-b1-master-bedroom.jpg',
      alt: 'Sunlit air-conditioned master bedroom with teak wardrobe wall and balcony access',
      title: 'Sunlit Master Bedroom & Balcony',
      category: 'Bedrooms',
      unitLabel: 'Villa B1',
      aspect: 'landscape',
    },
    {
      id: 'g-b1-lounge',
      src: '/images/property/villa-b1-living-lounge.jpg',
      alt: 'Spacious family lounge with leather sofas, woven cane chairs, wooden table, and vintage clock',
      title: 'Family Seating Lounge',
      category: 'Living & Spaces',
      unitLabel: 'Villa B1',
      aspect: 'portrait',
    },
    {
      id: 'g-b1-jacuzzi',
      src: '/images/property/villa-b1-jacuzzi-bath.jpg',
      alt: 'Master bathroom featuring a corner jacuzzi soaking tub, wall-mounted water heater, and shower',
      title: 'Corner Jacuzzi Soaking Bath',
      category: 'Bath & Entrance',
      unitLabel: 'Villa B1',
      aspect: 'portrait',
    },
    {
      id: 'g-b1-dining',
      src: '/images/property/villa-b1-dining-tv.jpg',
      alt: 'Dining table beneath flat-screen TV and floating wall shelves with wooden cabinetry',
      title: 'Dining & Entertainment Corner',
      category: 'Kitchen & Dining',
      unitLabel: 'Villa B1',
      aspect: 'landscape',
    },
    {
      id: 'g-b1-twin-double',
      src: '/images/property/villa-b1-twin-double-bedroom.jpg',
      alt: 'Spacious air-conditioned bedroom with two double beds and patterned area rug',
      title: 'Twin-Double Family Bedroom',
      category: 'Bedrooms',
      unitLabel: 'Villa B1',
      aspect: 'portrait',
    },
    {
      id: 'g-b1-wardrobe',
      src: '/images/property/villa-b1-bedroom-wardrobe.jpg',
      alt: 'Bright bedroom with crisp white linens and floor-to-ceiling teak wardrobes',
      title: 'Wardrobe Bedroom Suite',
      category: 'Bedrooms',
      unitLabel: 'Villa B1',
      aspect: 'landscape',
    },
    {
      id: 'g-b1-kitchen-pass',
      src: '/images/property/villa-b1-kitchen-pass.jpg',
      alt: 'Open doorway from dining table directly into the modular wooden-cabinet kitchen',
      title: 'Dining-to-Kitchen Flow',
      category: 'Kitchen & Dining',
      unitLabel: 'Villa B1',
      aspect: 'portrait',
    },
    {
      id: 'g-b2-living',
      src: '/images/property/villa-b2-living-studio.jpg',
      alt: 'Villa B2 open living hall with L-shaped sofa, marble floor, TV, and sleeping nook',
      title: 'Open-Plan Living Hall',
      category: 'Living & Spaces',
      unitLabel: 'Villa B2',
      aspect: 'portrait',
    },
    {
      id: 'g-b2-bed',
      src: '/images/property/villa-b2-bedroom-blue.jpg',
      alt: 'Air-conditioned bedroom with king bed and ocean-blue curtains in Villa B2',
      title: 'Coastal Blue Bedroom',
      category: 'Bedrooms',
      unitLabel: 'Villa B2',
      aspect: 'portrait',
    },
    {
      id: 'g-b3-living',
      src: '/images/property/villa-b3-living.jpg',
      alt: 'Beach Bliss 3 living room seating area with floor lamp, coffee table, and natural curtains',
      title: 'Beach House Living Lounge',
      category: 'Living & Spaces',
      unitLabel: 'Beach Bliss 3',
      aspect: 'landscape',
    },
    {
      id: 'g-b3-kitchen',
      src: '/images/property/villa-b3-kitchen.jpg',
      alt: 'Modular kitchen counter with three-burner gas stove, Faber chimney hood, and sunlit window',
      title: 'Gas Stove & Chimney Kitchen',
      category: 'Kitchen & Dining',
      unitLabel: 'Beach Bliss 3',
      aspect: 'portrait',
    },
    {
      id: 'g-b3-bed',
      src: '/images/property/villa-b3-bedroom-double.jpg',
      alt: 'Sunlit air-conditioned bedroom with wide double bed and en-suite bathroom door',
      title: 'Sunlit Double Bedroom',
      category: 'Bedrooms',
      unitLabel: 'Beach Bliss 3',
      aspect: 'portrait',
    },
    {
      id: 'g-b5-kitchen',
      src: '/images/property/villa-b5-kitchen-full.jpg',
      alt: 'Full kitchen with gas stove, induction cooktop, cookware, dishware, and large sunlit window',
      title: 'Full Group-Stay Kitchen',
      category: 'Kitchen & Dining',
      unitLabel: 'Beach House B5',
      aspect: 'portrait',
    },
    {
      id: 'g-b5-bed',
      src: '/images/property/villa-b5-bedroom-group.jpg',
      alt: 'Air-conditioned group bedroom with two joined double beds in Beach House B5',
      title: 'Double-Pair Group Bedroom',
      category: 'Bedrooms',
      unitLabel: 'Beach House B5',
      aspect: 'portrait',
    },
    {
      id: 'g-goibibo-suite',
      src: '/images/property/villa-goibibo-suite.jpg',
      alt: 'Spacious AC bedroom with two double beds, warm lamp light, and bean bag corner',
      title: 'Dual Double-Bed AC Suite',
      category: 'Bedrooms',
      unitLabel: 'Property Suite',
      aspect: 'landscape',
    },
  ] as GalleryPhoto[],

  nearbyAttractions: [
    {
      id: 'serenity-beach',
      name: 'Serenity Beach & Surfing Point',
      category: 'Beach',
      distanceNote: 'Approx. 380–460 m · 3–5 min walk',
      description: 'Quiet golden-sand stretch known for uninterrupted sunrise views, fishing boats, and beginner-friendly surf schools.',
      position: { lat: 11.9693, lng: 79.8466 },
      directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=11.9693,79.8466`,
    },
    {
      id: 'theevu-plage',
      name: 'Theevu Plage & Local Cafés',
      category: 'Dining & Culture',
      distanceNote: 'Approx. 100–400 m (listing-reported)',
      description: 'Seaside dining and independent cafés along the Serenity Beach lane in Kottakuppam.',
      position: { lat: 11.9708, lng: 79.8442 },
      directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=11.9708,79.8442`,
    },
    {
      id: 'auroville-beach',
      name: 'Auroville Beach',
      category: 'Beach',
      distanceNote: 'Approx. 1.6–2.2 km north',
      description: 'A broad, relaxed coastal beach north of Serenity Beach popular for morning walks and calm ocean horizons.',
      position: { lat: 11.9863, lng: 79.8473 },
      directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=11.9863,79.8473`,
    },
    {
      id: 'auroville',
      name: 'Auroville & Matrimandir',
      category: 'Landmark',
      distanceNote: 'Short drive via ECR / Auroville Road',
      description: 'International experimental township celebrated for sustainable architecture, serene forest trails, and artisan bakeries.',
      position: { lat: 12.0069, lng: 79.8106 },
      directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=12.0069,79.8106`,
    },
    {
      id: 'white-town',
      name: 'White Town & Promenade Beach',
      category: 'Landmark',
      distanceNote: 'Approx. 3.8–5.4 km south',
      description: 'Pondicherry’s iconic heritage quarter with pastel French colonial facades, cafés, Sri Aurobindo Ashram, and the Rock Beach seafront.',
      position: { lat: 11.9338, lng: 79.8355 },
      directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=11.9338,79.8355`,
    },
    {
      id: 'sri-aurobindo-ashram',
      name: 'Sri Aurobindo Ashram',
      category: 'Landmark',
      distanceNote: 'Approx. 4.3 km (listing-reported)',
      description: 'Historic spiritual landmark nestled in the quiet tree-lined streets of central Pondicherry.',
      position: { lat: 11.9367, lng: 79.8342 },
      directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=11.9367,79.8342`,
    },
    {
      id: 'pny-airport',
      name: 'Puducherry Airport (PNY)',
      category: 'Transit',
      distanceNote: 'Approx. 2.8 km (Agoda straight-line)',
      description: 'Nearest regional airport connecting Puducherry with straightforward road access via Lawspet and ECR.',
      position: { lat: 11.9681, lng: 79.8102 },
      directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=11.9681,79.8102`,
    },
    {
      id: 'railway-station',
      name: 'Puducherry Railway Station',
      category: 'Transit',
      distanceNote: 'Approx. 5.2 km (Agoda listing)',
      description: 'Main rail terminus south of White Town; Chennai International Airport (MAA) sits along the scenic East Coast Road.',
      position: { lat: 11.9255, lng: 79.8266 },
      directionsUrl: `https://www.google.com/maps/dir/?api=1&origin=${lat},${lng}&destination=11.9255,79.8266`,
    },
  ] as NearbyAttraction[],

  ratings: {
    googleRating: '4.8',
    googleReviewCount: 387,
    googleProfileLabel: 'Google Business Profile',
    airbnbHostSummary: '4.53 average across 49 reviews (host profile)',
    airbnbHighlights: [
      { label: 'Hospitality & Helpful Staff', note: 'Frequently highlighted in verified Airbnb reviews' },
      { label: 'Steps from Serenity Beach', note: 'Walkable sunrise & shoreline access praised by guests' },
      { label: 'Spacious Comfort for Groups', note: 'Generous 3BHK halls and multi-bed family layouts' },
      { label: 'Cleanliness & Functional Kitchen', note: 'Well-kept rooms suited for self-contained stays' },
    ],
    // Add only owner-approved, verifiable guest reviews below. Left intentionally empty for this demonstration.
    approvedTestimonials: [] as ApprovedTestimonial[],
  },
};
