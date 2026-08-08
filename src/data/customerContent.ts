// Centralized Photography & Content Configuration for Customer Experience
// Real-world photography URLs from verified high-availability CDN with reliable fallbacks

export interface ChauffeurProfile {
  id: string;
  name: string;
  photo: string;
  rating: number;
  tripsCompleted: number;
  experience: string;
  assignedVehicle: string;
  plateNumber: string;
  badges: string[];
  bio: string;
}

export interface CustomerTestimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  avatar: string;
  rating: number;
  route: string;
  comment: string;
  date: string;
}

export interface PopularRoute {
  id: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  sedanFare: number;
  suvFare: number;
  innovaFare: number;
  highlight: string;
}

export interface FleetItem {
  id: string;
  category: "Sedan" | "SUV" | "Innova" | "Tempo Traveller" | "Premium";
  title: string;
  subtitle: string;
  models: string;
  image: string;
  seats: number;
  luggage: number;
  hasAC: boolean;
  startingFare: number;
  perKmRate: number;
  features: string[];
  bestFor: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  ctaText: string;
  tripType: "Airport" | "Outstation" | "Local" | "Corporate";
  startingPrice: string;
  benefits: string[];
}

// 1. Centralized Image URLs
export const customerImages = {
  heroChauffeur: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=80",
  heroCar: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
  airport: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1000&q=80",
  airportTerminal: "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1000&q=80",
  outstation: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80",
  local: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80",
  corporate: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80",
  chauffeurSection: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
  whyChooseUs: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
  
  // Fleet Categories
  fleetSedan: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
  fleetSuv: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
  fleetInnova: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
  fleetTempo: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80",
  fleetPremium: "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=900&q=80",
  
  // Chauffeurs
  driverAmit: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
  driverSuresh: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  driverRakesh: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
};

// 2. Chauffeur Profiles (Demo Records)
export const chauffeurs: ChauffeurProfile[] = [
  {
    id: "DRV-101",
    name: "Amit Kumar",
    photo: customerImages.driverAmit,
    rating: 4.9,
    tripsCompleted: 238,
    experience: "5 Years Commercial Driving",
    assignedVehicle: "Toyota Etios / Dzire",
    plateNumber: "BR01 AB 1234",
    badges: ["Verified Badge", "Airport Specialist", "Top Rated"],
    bio: "Punctual and courteous commercial chauffeur specializing in Patna Airport and South Bihar outstation routes.",
  },
  {
    id: "DRV-102",
    name: "Suresh Kumar",
    photo: customerImages.driverSuresh,
    rating: 4.8,
    tripsCompleted: 194,
    experience: "4 Years Commercial Driving",
    assignedVehicle: "Toyota Innova Crysta",
    plateNumber: "BR01 CD 5678",
    badges: ["Verified Badge", "Highway Expert", "Family Trips"],
    bio: "Long-route highway specialist with extensive experience navigating Patna–Gaya, Rajgir, and Varanasi corridors.",
  },
  {
    id: "DRV-103",
    name: "Rakesh Kumar",
    photo: customerImages.driverRakesh,
    rating: 4.7,
    tripsCompleted: 162,
    experience: "3 Years Commercial Driving",
    assignedVehicle: "Maruti Ertiga",
    plateNumber: "BR01 EF 9012",
    badges: ["Verified Badge", "Corporate Desk", "Punctual"],
    bio: "Dedicated corporate and city chauffeur familiar with all prime Patna business hubs, hospitals, and hotels.",
  },
];

// 3. Customer Testimonials
export const testimonials: CustomerTestimonial[] = [
  {
    id: "TEST-01",
    name: "Rahul Kumar",
    role: "Regular Passenger",
    city: "Boring Road, Patna",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    route: "Patna Airport Transfer",
    comment: "Booked an airport transfer for an early morning 6:00 AM flight. Driver arrived 15 minutes before time, car was impeccably clean, and no surge pricing was added.",
    date: "August 2026",
  },
  {
    id: "TEST-02",
    name: "Priya Sharma",
    role: "Family Traveler",
    city: "Kankarbagh, Patna",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    route: "Patna to Bodh Gaya Round Trip",
    comment: "Used the Innova Crysta service for a Patna to Gaya family pilgrimage. The booking was straightforward, vehicle was well maintained with strong AC, and the chauffeur was courteous.",
    date: "July 2026",
  },
  {
    id: "TEST-03",
    name: "Ankit Verma",
    role: "Operations Lead, Pharma",
    city: "Muzaffarpur",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    route: "Corporate Intercity Travel",
    comment: "Good option for corporate travel across Bihar. We received automated GST invoices and reliable point-to-point dispatch without billing hassles.",
    date: "July 2026",
  },
];

// 4. Popular Routes from Patna
export const popularRoutes: PopularRoute[] = [
  {
    id: "RT-01",
    from: "Patna Airport (PAT)",
    to: "Boring Road / Bailey Road",
    distance: "9 km",
    duration: "25 mins",
    sedanFare: 650,
    suvFare: 950,
    innovaFare: 1400,
    highlight: "Fixed Airport Fare • Zero Waiting Charge",
  },
  {
    id: "RT-02",
    from: "Patna City / Fraser Road",
    to: "Gaya / Bodh Gaya",
    distance: "115 km",
    duration: "2.5 hrs",
    sedanFare: 2400,
    suvFare: 3200,
    innovaFare: 4200,
    highlight: "NH 22 Highway • Toll Inclusive Available",
  },
  {
    id: "RT-03",
    from: "Patna",
    to: "Rajgir / Nalanda / Pawapuri",
    distance: "98 km",
    duration: "2.2 hrs",
    sedanFare: 2800,
    suvFare: 3600,
    innovaFare: 4800,
    highlight: "Tourism Route • Same-Day Return Available",
  },
  {
    id: "RT-04",
    from: "Patna",
    to: "Muzaffarpur",
    distance: "76 km",
    duration: "1.8 hrs",
    sedanFare: 2800,
    suvFare: 3500,
    innovaFare: 4600,
    highlight: "North Bihar Expressway Route",
  },
  {
    id: "RT-05",
    from: "Patna Junction",
    to: "IIT Patna / Bihta Industrial Zone",
    distance: "32 km",
    duration: "55 mins",
    sedanFare: 950,
    suvFare: 1450,
    innovaFare: 1950,
    highlight: "Industrial Corridor Special",
  },
  {
    id: "RT-06",
    from: "Patna Airport",
    to: "Danapur Cantonment",
    distance: "12 km",
    duration: "30 mins",
    sedanFare: 800,
    suvFare: 1200,
    innovaFare: 1600,
    highlight: "Direct Airport Transfer",
  },
];

// 5. Fleet Showcase Data
export const fleetShowcase: FleetItem[] = [
  {
    id: "FL-SEDAN",
    category: "Sedan",
    title: "Toyota Etios / Maruti Dzire",
    subtitle: "Sedan Class",
    models: "Toyota Etios, Maruti Dzire",
    image: customerImages.fleetSedan,
    seats: 4,
    luggage: 2,
    hasAC: true,
    startingFare: 650,
    perKmRate: 11,
    features: ["Air Conditioned", "4 Passenger Seats", "2 Large Luggage", "Clean Sanitized Interior"],
    bestFor: "Airport drops, daily city rides, and economical outstation trips",
  },
  {
    id: "FL-SUV",
    category: "SUV",
    title: "Maruti Ertiga / Kia Carens",
    subtitle: "Spacious Multi-Utility",
    models: "Maruti Ertiga, Kia Carens",
    image: customerImages.fleetSuv,
    seats: 6,
    luggage: 4,
    hasAC: true,
    startingFare: 950,
    perKmRate: 14,
    features: ["Dual-Zone AC", "6 Passenger Capacity", "4 Luggage Bags", "Extra Legroom"],
    bestFor: "Family journeys, group airport transfers, and outstation trips",
  },
  {
    id: "FL-INNOVA",
    category: "Innova",
    title: "Toyota Innova Crysta",
    subtitle: "Premium Highway MPV",
    models: "Toyota Innova Crysta 2.4",
    image: customerImages.fleetInnova,
    seats: 6,
    luggage: 4,
    hasAC: true,
    startingFare: 1400,
    perKmRate: 17,
    features: ["Plush Captain Seats", "Rear Climate Control", "Premium Highway Ride", "Executive Recline"],
    bestFor: "Long-distance highway travel, VIP transfers, and pilgrimage tours",
  },
  {
    id: "FL-TEMPO",
    category: "Tempo Traveller",
    title: "Force Urbania / Traveller",
    subtitle: "Group Commercial Carrier",
    models: "Force Tempo Traveller 12/17 Seater",
    image: customerImages.fleetTempo,
    seats: 12,
    luggage: 10,
    hasAC: true,
    startingFare: 3500,
    perKmRate: 24,
    features: ["12-17 Pushback Seats", "Individual AC Vents", "Large Luggage Boot", "PA System"],
    bestFor: "Corporate offsites, wedding delegations, and large group tours",
  },
  {
    id: "FL-PREMIUM",
    category: "Premium",
    title: "Toyota Camry / Executive Class",
    subtitle: "Chauffeured Luxury Sedan",
    models: "Toyota Camry Hybrid / Luxury Sedan",
    image: customerImages.fleetPremium,
    seats: 4,
    luggage: 3,
    hasAC: true,
    startingFare: 2200,
    perKmRate: 22,
    features: ["Executive Leather Interior", "Silent Cabin", "Dedicated VIP Chauffeur", "Refreshments"],
    bestFor: "Corporate executives, delegation escorts, and luxury weddings",
  },
];

// 6. Service Cards
export const serviceCards: ServiceCardItem[] = [
  {
    id: "SRV-AIRPORT",
    title: "Airport Transfers",
    tagline: "Jay Prakash Narayan Airport (PAT)",
    description: "Punctual flight pickup and drop service with live flight monitoring and complimentary 30-min gate waiting.",
    image: customerImages.airportTerminal,
    ctaText: "Book Airport Ride",
    tripType: "Airport",
    startingPrice: "From ₹650",
    benefits: ["Zero flight delay charge", "Terminal gate pickup", "Luggage assistance"],
  },
  {
    id: "SRV-OUTSTATION",
    title: "Outstation Travel",
    tagline: "Bihar & Intercity Corridors",
    description: "Comfortable round-trip and one-way journeys across Gaya, Rajgir, Muzaffarpur, Darbhanga, and Varanasi.",
    image: customerImages.outstation,
    ctaText: "Plan Outstation Trip",
    tripType: "Outstation",
    startingPrice: "From ₹2,400",
    benefits: ["One-way & Round-trip", "Highway experienced drivers", "Transparent toll breakdown"],
  },
  {
    id: "SRV-LOCAL",
    title: "Local Patna City Cab",
    tagline: "Hourly & Full Day Rentals",
    description: "Convenient full-day and multi-stop city rides for shopping, medical visits, examinations, and meetings.",
    image: customerImages.local,
    ctaText: "Book Local Ride",
    tripType: "Local",
    startingPrice: "From ₹1,200 (4hr/40km)",
    benefits: ["Multiple stops included", "Flexible hourly packages", "Zero surge multipliers"],
  },
  {
    id: "SRV-CORPORATE",
    title: "Corporate Travel",
    tagline: "Executive Mobility Solutions",
    description: "Reliable, compliant transportation for corporate teams, guest delegations, and executive airport transfers.",
    image: customerImages.corporate,
    ctaText: "Corporate Enquiry",
    tripType: "Corporate",
    startingPrice: "Custom Contract Billing",
    benefits: ["Automated GST billing", "Monthly consolidated invoices", "Priority driver dispatch"],
  },
];

// 7. Why Choose Us Business Pillars
export const whyChooseUsPillars = [
  {
    title: "Professional Drivers",
    description: "Background-checked commercial chauffeurs with valid commercial licenses and deep local road knowledge.",
  },
  {
    title: "Clean & Sanitized Fleet",
    description: "Vehicles maintained under strict mechanical schedules with chilled AC and clean interiors for passenger comfort.",
  },
  {
    title: "Transparent Fixed Pricing",
    description: "Clear fixed fares without unexpected peak multipliers or hidden night charges. What you see is what you pay.",
  },
  {
    title: "On-Time Pickup Guarantee",
    description: "Dedicated 24/7 dispatch control room tracking vehicle arrival to ensure you never miss a flight or train.",
  },
];

// 8. How It Works Steps
export const howItWorksSteps = [
  {
    step: "01",
    title: "Search your ride",
    description: "Enter pickup address, destination, travel date, and desired departure time.",
  },
  {
    step: "02",
    title: "Choose your vehicle",
    description: "Select the ideal car category based on group size, luggage, and comfort preferences.",
  },
  {
    step: "03",
    title: "Ride with confidence",
    description: "Receive instant driver assignment with vehicle details and live dispatch tracking.",
  },
];
