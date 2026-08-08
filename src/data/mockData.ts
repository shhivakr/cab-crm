export type CustomerType = "retail" | "corporate";
export type CustomerStatus = "ACTIVE" | "INACTIVE";

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  type: CustomerType;
  status: CustomerStatus;
  companyName?: string;
  gstin?: string;
  address: string;
  city: string;
  totalTrips: number;
  lifetimeSpend: string;
  lastBookingDate: string;
  createdAt: string;
  preferredContactMethod?: "Phone" | "Email" | "WhatsApp";
  notes?: string;
}

export type DriverStatus = "AVAILABLE" | "ASSIGNED" | "ON_TRIP" | "OFF_DUTY" | "INACTIVE";
export type ComplianceStatus = "VALID" | "EXPIRING_SOON" | "EXPIRED";

export interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  dob: string;
  licenseNumber: string;
  licenseType: "Commercial LMV" | "Commercial HMV" | "Commercial PSV";
  licenseExpiry: string;
  licenseStatus: ComplianceStatus;
  joiningDate: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  rating: number;
  tripsCompleted: number;
  todayTrips: number;
  cancellationRate: string;
  totalEarnings: string;
  status: DriverStatus;
  assignedVehicleId?: string;
  assignedVehiclePlate: string;
  vehicleModel: string;
  experience: string;
}

export type VehicleCategory = "Sedan" | "SUV" | "Innova" | "Tempo Traveller" | "Premium";
export type VehicleStatus = "AVAILABLE" | "ASSIGNED" | "ON_TRIP" | "MAINTENANCE" | "INACTIVE";

export interface MaintenanceRecord {
  id: string;
  date: string;
  type: string;
  cost: number;
  description: string;
  provider: string;
}

export interface Vehicle {
  id: string;
  plateNumber: string;
  model: string;
  category: VehicleCategory;
  year: number;
  seats: number;
  luggageCapacity: number;
  hasAC: boolean;
  fuelType: string;
  color: string;
  status: VehicleStatus;
  assignedDriverName?: string;
  assignedDriverId?: string;
  assignedDriverPhone?: string;
  todayTrips: number;
  fitnessExpiry: string;
  fitnessStatus: ComplianceStatus;
  insuranceExpiry: string;
  insuranceStatus: ComplianceStatus;
  permitExpiry: string;
  permitStatus: ComplianceStatus;
  pucExpiry: string;
  pucStatus: ComplianceStatus;
  maintenanceHistory: MaintenanceRecord[];
}

export type BookingStatus =
  | "NEW"
  | "CONFIRMED"
  | "DRIVER_ASSIGNED"
  | "DRIVER_ARRIVED"
  | "ON_TRIP"
  | "COMPLETED"
  | "CANCELLED";

export type TripType = "Local" | "Airport" | "Outstation" | "Corporate";
export type PaymentStatus = "PAID" | "PENDING" | "PARTIAL" | "REFUNDED";
export type PaymentMethod = "Cash" | "UPI" | "Corporate Credit" | "Card" | "Bank Transfer";
export type BookingSource =
  | "Customer Portal"
  | "Dispatcher Direct"
  | "Corporate Desk"
  | "Phone Reservation";

export interface TimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  description?: string;
  completed: boolean;
  current?: boolean;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerType?: CustomerType;
  customerCity?: string;
  customerTotalTrips?: number;
  customerLifetimeSpend?: string;
  pickupLocation: string;
  dropLocation: string;
  pickupDate: string;
  pickupTime: string;
  tripType: TripType;
  vehicleCategory: VehicleCategory;
  passengers: number;
  luggage: number;
  estimatedDistance: string;
  estimatedDuration: string;
  fare: number;
  advance: number;
  remaining: number;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  status: BookingStatus;
  source: BookingSource;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  driverRating?: number;
  driverLicense?: string;
  vehicleId?: string;
  vehiclePlate?: string;
  vehicleModel?: string;
  specialInstructions?: string;
  createdAt: string;
  cancellationReason?: string;
  cancellationNotes?: string;
  timeline: TimelineEvent[];
}

export interface RevenueDataPoint {
  day: string;
  revenue: number;
  formattedRevenue: string;
  trips: number;
}

export interface DashboardStats {
  todaysBookings: number;
  todaysRevenue: number;
  activeTrips: number;
  unassignedBookings: number;
  availableVehicles: number;
  totalVehicles: number;
  pendingPayments: number;
}

// 22 Comprehensive Realistic Customers
export const mockCustomers: Customer[] = [
  {
    id: "CUST-101",
    name: "Rahul Kumar",
    phone: "+91 98765 43210",
    email: "rahul.kumar@gmail.com",
    type: "retail",
    status: "ACTIVE",
    address: "Flat 402, Krishna Apartment, Boring Road",
    city: "Patna (Boring Road)",
    totalTrips: 14,
    lifetimeSpend: "₹18,500",
    lastBookingDate: "08 Aug 2026",
    createdAt: "12 Jan 2025",
    preferredContactMethod: "Phone",
    notes: "Frequent airport traveler. Prefers front-seat legroom.",
  },
  {
    id: "CUST-102",
    name: "Medanta Hospital Logistics",
    phone: "+91 94310 55100",
    email: "logistics@medanta.org",
    type: "corporate",
    status: "ACTIVE",
    companyName: "Medanta Hospital Patna",
    gstin: "10ABCDE1234F1Z9",
    address: "Medical Enclave, Kankarbagh Main Road",
    city: "Kankarbagh, Patna",
    totalTrips: 182,
    lifetimeSpend: "₹2,45,600",
    lastBookingDate: "08 Aug 2026",
    createdAt: "04 Mar 2024",
    preferredContactMethod: "Email",
    notes: "Monthly consolidated corporate invoicing. Requires AC sedans & SUVs for visiting surgeons.",
  },
  {
    id: "CUST-103",
    name: "Priya Sharma",
    phone: "+91 98350 19283",
    email: "priya.sharma@yahoo.com",
    type: "retail",
    status: "ACTIVE",
    address: "House 12, Road No 3, Rajendra Nagar",
    city: "Patna (Rajendra Nagar)",
    totalTrips: 8,
    lifetimeSpend: "₹22,100",
    lastBookingDate: "08 Aug 2026",
    createdAt: "18 Jun 2025",
    preferredContactMethod: "WhatsApp",
    notes: "Regular family outstation trips to Gaya and Rajgir.",
  },
  {
    id: "CUST-104",
    name: "Hotel Maurya Concierge",
    phone: "+91 612 2201000",
    email: "concierge@hotelmaurya.com",
    type: "corporate",
    status: "ACTIVE",
    companyName: "Hotel Maurya Patna",
    gstin: "10AAACM9988G1Z1",
    address: "Fraser Road, South Gandhi Maidan",
    city: "South Gandhi Maidan, Patna",
    totalTrips: 340,
    lifetimeSpend: "₹4,12,000",
    lastBookingDate: "08 Aug 2026",
    createdAt: "10 Jan 2024",
    preferredContactMethod: "Phone",
    notes: "VIP guest airport pickups and full-day local city rentals.",
  },
  {
    id: "CUST-105",
    name: "Neha Verma",
    phone: "+91 98350 44123",
    email: "neha.verma@outlook.com",
    type: "retail",
    status: "ACTIVE",
    address: "B-204, Ashiana Galaxy, Bailey Road",
    city: "Patna (Bailey Road)",
    totalTrips: 6,
    lifetimeSpend: "₹14,200",
    lastBookingDate: "08 Aug 2026",
    createdAt: "02 Feb 2026",
    preferredContactMethod: "WhatsApp",
  },
  {
    id: "CUST-106",
    name: "Amit Singh",
    phone: "+91 94312 88401",
    email: "amit.singh@tcs.com",
    type: "retail",
    status: "ACTIVE",
    address: "Plot 88, Patliputra Industrial Area",
    city: "Patna (Patliputra)",
    totalTrips: 11,
    lifetimeSpend: "₹16,800",
    lastBookingDate: "08 Aug 2026",
    createdAt: "14 Jul 2025",
    preferredContactMethod: "Phone",
  },
  {
    id: "CUST-107",
    name: "Dr. Alok Verma",
    phone: "+91 94700 33419",
    email: "dr.alokverma@aiims.edu",
    type: "retail",
    status: "ACTIVE",
    address: "Faculty Quarters C-12, AIIMS Campus",
    city: "Patna (Danapur)",
    totalTrips: 22,
    lifetimeSpend: "₹31,500",
    lastBookingDate: "08 Aug 2026",
    createdAt: "22 Nov 2024",
    preferredContactMethod: "Phone",
    notes: "Requires on-time morning hospital duty departures.",
  },
  {
    id: "CUST-108",
    name: "ITC Limited Patna Desk",
    phone: "+91 91223 99012",
    email: "v.malhotra@itc.in",
    type: "corporate",
    status: "ACTIVE",
    companyName: "ITC Limited Patna",
    gstin: "10AAACI1234K1Z5",
    address: "5th Floor, Maurya Centre, Exhibition Road",
    city: "Exhibition Road, Patna",
    totalTrips: 45,
    lifetimeSpend: "₹88,400",
    lastBookingDate: "08 Aug 2026",
    createdAt: "15 Apr 2024",
    preferredContactMethod: "Email",
  },
  {
    id: "CUST-109",
    name: "Rajesh Ranjan",
    phone: "+91 94314 55667",
    email: "rajesh.ranjan@bihargov.in",
    type: "retail",
    status: "ACTIVE",
    address: "Quarter 14, Old Secretariat Campus",
    city: "Patna (Secretariat)",
    totalTrips: 19,
    lifetimeSpend: "₹29,800",
    lastBookingDate: "08 Aug 2026",
    createdAt: "08 Dec 2024",
    preferredContactMethod: "Phone",
  },
  {
    id: "CUST-110",
    name: "Ananya Roy",
    phone: "+91 98351 22334",
    email: "ananya.roy@deloitte.com",
    type: "retail",
    status: "ACTIVE",
    address: "Flat 101, Surya Enclave, SK Puri",
    city: "Patna (SK Puri)",
    totalTrips: 9,
    lifetimeSpend: "₹15,400",
    lastBookingDate: "08 Aug 2026",
    createdAt: "19 Sep 2025",
    preferredContactMethod: "Email",
  },
  {
    id: "CUST-111",
    name: "NTPC Barh Project Office",
    phone: "+91 612 2540012",
    email: "transport@ntpcbarh.co.in",
    type: "corporate",
    status: "ACTIVE",
    companyName: "NTPC Eastern Region HQ",
    gstin: "10AAACN1928M1ZP",
    address: "Lok Nayak Jai Prakash Bhawan, Dak Bunglow",
    city: "Dak Bunglow, Patna",
    totalTrips: 64,
    lifetimeSpend: "₹1,58,000",
    lastBookingDate: "07 Aug 2026",
    createdAt: "05 May 2024",
    preferredContactMethod: "Email",
  },
  {
    id: "CUST-112",
    name: "Sunita Devi",
    phone: "+91 93041 88990",
    email: "sunita.devi@rediffmail.com",
    type: "retail",
    status: "ACTIVE",
    address: "House 45, Anandpuri, West Boring Canal Road",
    city: "Patna (Anandpuri)",
    totalTrips: 5,
    lifetimeSpend: "₹8,900",
    lastBookingDate: "07 Aug 2026",
    createdAt: "10 Jan 2026",
    preferredContactMethod: "Phone",
  },
  {
    id: "CUST-113",
    name: "IIT Patna Guest House",
    phone: "+91 611 5233000",
    email: "guesthouse@iitp.ac.in",
    type: "corporate",
    status: "ACTIVE",
    companyName: "Indian Institute of Technology Patna",
    gstin: "10AAATI5566L1Z4",
    address: "Main Academic Complex, Bihta",
    city: "Bihta, Patna",
    totalTrips: 112,
    lifetimeSpend: "₹2,10,500",
    lastBookingDate: "08 Aug 2026",
    createdAt: "01 Feb 2024",
    preferredContactMethod: "Email",
  },
  {
    id: "CUST-114",
    name: "Kunal Kashyap",
    phone: "+91 94702 77112",
    email: "kunal.kashyap@gmail.com",
    type: "retail",
    status: "ACTIVE",
    address: "Shastri Nagar, Block B, House 3",
    city: "Patna (Shastri Nagar)",
    totalTrips: 7,
    lifetimeSpend: "₹12,400",
    lastBookingDate: "08 Aug 2026",
    createdAt: "11 Nov 2025",
    preferredContactMethod: "Phone",
  },
  {
    id: "CUST-115",
    name: "Sudhir Kumar Jha",
    phone: "+91 98354 11229",
    email: "sudhir.jha@advocates.org",
    type: "retail",
    status: "ACTIVE",
    address: "Patna High Court Bar Association Chamber 42",
    city: "Patna (High Court)",
    totalTrips: 16,
    lifetimeSpend: "₹24,600",
    lastBookingDate: "08 Aug 2026",
    createdAt: "03 Aug 2024",
    preferredContactMethod: "Phone",
  },
  {
    id: "CUST-116",
    name: "Tata Motors Regional Hub",
    phone: "+91 612 2380123",
    email: "bihar.admin@tatamotors.com",
    type: "corporate",
    status: "ACTIVE",
    companyName: "Tata Motors Commercial Vehicles",
    gstin: "10AAACT0412J1Z8",
    address: "Didarganj Bypass, Patna City",
    city: "Didarganj, Patna",
    totalTrips: 38,
    lifetimeSpend: "₹76,400",
    lastBookingDate: "07 Aug 2026",
    createdAt: "14 Jul 2024",
    preferredContactMethod: "Email",
  },
  {
    id: "CUST-117",
    name: "Ritu Chawla",
    phone: "+91 91228 33441",
    email: "ritu.chawla@gmail.com",
    type: "retail",
    status: "ACTIVE",
    address: "Golghar Enclave, Flat 2B",
    city: "Patna (Golghar)",
    totalTrips: 4,
    lifetimeSpend: "₹6,800",
    lastBookingDate: "08 Aug 2026",
    createdAt: "01 Mar 2026",
    preferredContactMethod: "WhatsApp",
  },
  {
    id: "CUST-118",
    name: "Dr. Manish Kumar",
    phone: "+91 94318 00192",
    email: "drmanish@ruban.org",
    type: "retail",
    status: "ACTIVE",
    address: "Ruban Memorial Hospital, Gandhi Maidan",
    city: "Patna (Gandhi Maidan)",
    totalTrips: 13,
    lifetimeSpend: "₹21,200",
    lastBookingDate: "08 Aug 2026",
    createdAt: "19 Oct 2024",
    preferredContactMethod: "Phone",
  },
  {
    id: "CUST-119",
    name: "Pankaj Tiwari",
    phone: "+91 94709 44331",
    email: "pankaj.tiwari@reliance.com",
    type: "corporate",
    status: "ACTIVE",
    companyName: "Reliance Retail Bihar",
    gstin: "10AAACR9910H1ZZ",
    address: "P&M Mall Commercial Block, Patliputra",
    city: "Patliputra, Patna",
    totalTrips: 52,
    lifetimeSpend: "₹94,500",
    lastBookingDate: "07 Aug 2026",
    createdAt: "28 Feb 2024",
    preferredContactMethod: "Email",
  },
  {
    id: "CUST-120",
    name: "Smita Kumari",
    phone: "+91 98357 66554",
    email: "smita.k@gmail.com",
    type: "retail",
    status: "ACTIVE",
    address: "House 18, Nala Road, Kadamkuan",
    city: "Patna (Kadamkuan)",
    totalTrips: 3,
    lifetimeSpend: "₹4,600",
    lastBookingDate: "08 Aug 2026",
    createdAt: "14 May 2026",
    preferredContactMethod: "Phone",
  },
  {
    id: "CUST-121",
    name: "Vivek Agrawal",
    phone: "+91 94311 22998",
    email: "vivek.agrawal@agrawaltraders.in",
    type: "retail",
    status: "INACTIVE",
    address: "Marufganj Mandi, Patna City",
    city: "Patna City",
    totalTrips: 2,
    lifetimeSpend: "₹3,200",
    lastBookingDate: "12 May 2026",
    createdAt: "10 Dec 2025",
    preferredContactMethod: "Phone",
    notes: "Account temporarily inactive upon customer request.",
  },
  {
    id: "CUST-122",
    name: "Brajesh Mishra",
    phone: "+91 93049 00881",
    email: "brajesh.m@gmail.com",
    type: "retail",
    status: "ACTIVE",
    address: "Kurji Holy Family Hospital Road",
    city: "Patna (Kurji)",
    totalTrips: 10,
    lifetimeSpend: "₹17,400",
    lastBookingDate: "08 Aug 2026",
    createdAt: "09 Jan 2025",
    preferredContactMethod: "Phone",
  },
];

// 12 Comprehensive Realistic Drivers
export const initialDrivers: Driver[] = [
  {
    id: "DRV-101",
    name: "Amit Kumar",
    phone: "+91 98765 11001",
    email: "amit.kumar.drv@patnacabs.in",
    address: "House 14, Digha Ghat Road, Patna - 800011",
    dob: "14 May 1988",
    licenseNumber: "BR-012018001101",
    licenseType: "Commercial LMV",
    licenseExpiry: "18 Dec 2027",
    licenseStatus: "VALID",
    joiningDate: "15 Mar 2019",
    emergencyContactName: "Sunita Kumar (Wife)",
    emergencyContactPhone: "+91 98765 99110",
    rating: 4.8,
    tripsCompleted: 490,
    todayTrips: 3,
    cancellationRate: "1.2%",
    totalEarnings: "₹4,82,600",
    status: "ASSIGNED",
    assignedVehicleId: "VEH-101",
    assignedVehiclePlate: "BR01 AB 1234",
    vehicleModel: "Toyota Etios",
    experience: "7 Yrs",
  },
  {
    id: "DRV-102",
    name: "Suresh Kumar",
    phone: "+91 98765 22002",
    email: "suresh.kumar.drv@patnacabs.in",
    address: "Near Anisabad Golambar, Patna - 800002",
    dob: "22 Aug 1984",
    licenseNumber: "BR-012017002202",
    licenseType: "Commercial LMV",
    licenseExpiry: "12 Jan 2027",
    licenseStatus: "VALID",
    joiningDate: "10 Feb 2018",
    emergencyContactName: "Ramesh Kumar (Brother)",
    emergencyContactPhone: "+91 98765 88220",
    rating: 4.7,
    tripsCompleted: 620,
    todayTrips: 4,
    cancellationRate: "0.8%",
    totalEarnings: "₹6,15,400",
    status: "ON_TRIP",
    assignedVehicleId: "VEH-102",
    assignedVehiclePlate: "BR01 CD 5678",
    vehicleModel: "Maruti Dzire",
    experience: "9 Yrs",
  },
  {
    id: "DRV-103",
    name: "Rakesh Kumar",
    phone: "+91 98765 33003",
    email: "rakesh.kumar.drv@patnacabs.in",
    address: "Phulwari Sharif, Patna - 801505",
    dob: "05 Nov 1989",
    licenseNumber: "BR-012019003303",
    licenseType: "Commercial LMV",
    licenseExpiry: "04 Mar 2028",
    licenseStatus: "VALID",
    joiningDate: "20 May 2019",
    emergencyContactName: "Pooja Devi (Wife)",
    emergencyContactPhone: "+91 98765 77330",
    rating: 4.9,
    tripsCompleted: 580,
    todayTrips: 2,
    cancellationRate: "0.4%",
    totalEarnings: "₹5,90,200",
    status: "ASSIGNED",
    assignedVehicleId: "VEH-103",
    assignedVehiclePlate: "BR01 EF 5678",
    vehicleModel: "Toyota Innova",
    experience: "8 Yrs",
  },
  {
    id: "DRV-104",
    name: "Manoj Yadav",
    phone: "+91 98350 44123",
    email: "manoj.yadav.drv@patnacabs.in",
    address: "Danapur Cantt, Khagaul Road, Patna - 801105",
    dob: "19 Jan 1983",
    licenseNumber: "BR-012016001290",
    licenseType: "Commercial LMV",
    licenseExpiry: "28 Nov 2026",
    licenseStatus: "EXPIRING_SOON",
    joiningDate: "11 Jan 2017",
    emergencyContactName: "Dinesh Yadav (Father)",
    emergencyContactPhone: "+91 98350 99441",
    rating: 4.8,
    tripsCompleted: 840,
    todayTrips: 4,
    cancellationRate: "1.5%",
    totalEarnings: "₹8,45,000",
    status: "ON_TRIP",
    assignedVehicleId: "VEH-104",
    assignedVehiclePlate: "BR01 GH 9012",
    vehicleModel: "Toyota Etios",
    experience: "10 Yrs",
  },
  {
    id: "DRV-105",
    name: "Sunil Kumar Singh",
    phone: "+91 94310 99881",
    email: "sunil.singh.drv@patnacabs.in",
    address: "Kankarbagh Colony More, Patna - 800020",
    dob: "08 Jul 1980",
    licenseNumber: "BR-012015003411",
    licenseType: "Commercial HMV",
    licenseExpiry: "15 Feb 2027",
    licenseStatus: "VALID",
    joiningDate: "05 Aug 2016",
    emergencyContactName: "Meena Singh (Wife)",
    emergencyContactPhone: "+91 94310 11998",
    rating: 5.0,
    tripsCompleted: 1120,
    todayTrips: 3,
    cancellationRate: "0.2%",
    totalEarnings: "₹12,80,000",
    status: "ON_TRIP",
    assignedVehicleId: "VEH-105",
    assignedVehiclePlate: "BR01 PB 4821",
    vehicleModel: "Toyota Innova Crysta",
    experience: "12 Yrs",
  },
  {
    id: "DRV-106",
    name: "Sanjay Paswan",
    phone: "+91 91223 88190",
    email: "sanjay.paswan.drv@patnacabs.in",
    address: "Kumhrar, Near Archeological Park, Patna - 800026",
    dob: "12 Mar 1991",
    licenseNumber: "BR-012019007623",
    licenseType: "Commercial LMV",
    licenseExpiry: "19 Sep 2027",
    licenseStatus: "VALID",
    joiningDate: "14 Oct 2020",
    emergencyContactName: "Anita Devi (Wife)",
    emergencyContactPhone: "+91 91223 11881",
    rating: 4.7,
    tripsCompleted: 390,
    todayTrips: 1,
    cancellationRate: "2.1%",
    totalEarnings: "₹3,95,000",
    status: "ASSIGNED",
    assignedVehicleId: "VEH-106",
    assignedVehiclePlate: "BR01 JK 3456",
    vehicleModel: "Maruti Ertiga",
    experience: "6 Yrs",
  },
  {
    id: "DRV-107",
    name: "Vikash Sharma",
    phone: "+91 93040 11223",
    email: "vikash.sharma.drv@patnacabs.in",
    address: "Rajbanshi Nagar, Bailey Road, Patna - 800023",
    dob: "30 Sep 1994",
    licenseNumber: "BR-012021008910",
    licenseType: "Commercial LMV",
    licenseExpiry: "10 Oct 2026",
    licenseStatus: "EXPIRING_SOON",
    joiningDate: "02 Jun 2022",
    emergencyContactName: "Satish Sharma (Brother)",
    emergencyContactPhone: "+91 93040 99001",
    rating: 4.8,
    tripsCompleted: 210,
    todayTrips: 2,
    cancellationRate: "1.0%",
    totalEarnings: "₹2,18,000",
    status: "ASSIGNED",
    assignedVehicleId: "VEH-107",
    assignedVehiclePlate: "BR01 MN 7890",
    vehicleModel: "Maruti Dzire",
    experience: "4 Yrs",
  },
  {
    id: "DRV-108",
    name: "Deepak Choudhary",
    phone: "+91 94701 44556",
    email: "deepak.c.drv@patnacabs.in",
    address: "Patna City, Near Gurudwara, Patna - 800008",
    dob: "17 Apr 1992",
    licenseNumber: "BR-012020005512",
    licenseType: "Commercial LMV",
    licenseExpiry: "22 May 2028",
    licenseStatus: "VALID",
    joiningDate: "18 Aug 2021",
    emergencyContactName: "Geeta Devi (Mother)",
    emergencyContactPhone: "+91 94701 88990",
    rating: 4.6,
    tripsCompleted: 340,
    todayTrips: 1,
    cancellationRate: "1.8%",
    totalEarnings: "₹3,40,000",
    status: "AVAILABLE",
    assignedVehicleId: "VEH-108",
    assignedVehiclePlate: "BR01 PQ 1122",
    vehicleModel: "Hyundai Aura",
    experience: "5 Yrs",
  },
  {
    id: "DRV-109",
    name: "Pappu Yadav",
    phone: "+91 94312 33445",
    email: "pappu.yadav.drv@patnacabs.in",
    address: "Gardanibagh Road No 10, Patna - 800001",
    dob: "02 Feb 1982",
    licenseNumber: "BR-012014002233",
    licenseType: "Commercial LMV",
    licenseExpiry: "14 Jul 2028",
    licenseStatus: "VALID",
    joiningDate: "10 Feb 2016",
    emergencyContactName: "Kailash Yadav (Brother)",
    emergencyContactPhone: "+91 94312 88771",
    rating: 4.8,
    tripsCompleted: 920,
    todayTrips: 3,
    cancellationRate: "0.6%",
    totalEarnings: "₹9,80,000",
    status: "AVAILABLE",
    assignedVehicleId: "VEH-109",
    assignedVehiclePlate: "BR01 RS 3344",
    vehicleModel: "Kia Carens",
    experience: "11 Yrs",
  },
  {
    id: "DRV-110",
    name: "Ajay Kumar Mishra",
    phone: "+91 98352 77889",
    email: "ajay.mishra.drv@patnacabs.in",
    address: "Boring Canal Road, Nageshwar Colony, Patna - 800001",
    dob: "25 Dec 1987",
    licenseNumber: "BR-012018005566",
    licenseType: "Commercial PSV",
    licenseExpiry: "15 Aug 2027",
    licenseStatus: "VALID",
    joiningDate: "19 Nov 2019",
    emergencyContactName: "Sarita Mishra (Wife)",
    emergencyContactPhone: "+91 98352 11009",
    rating: 4.9,
    tripsCompleted: 440,
    todayTrips: 0,
    cancellationRate: "0.5%",
    totalEarnings: "₹5,10,000",
    status: "OFF_DUTY",
    assignedVehicleId: "VEH-110",
    assignedVehiclePlate: "BR01 TU 5566",
    vehicleModel: "Force Urbania",
    experience: "7 Yrs",
  },
  {
    id: "DRV-111",
    name: "Vinod Rai",
    phone: "+91 91220 66778",
    email: "vinod.rai.drv@patnacabs.in",
    address: "Kurji Balupar, Patna - 800010",
    dob: "11 Jun 1986",
    licenseNumber: "BR-012017009900",
    licenseType: "Commercial LMV",
    licenseExpiry: "11 Oct 2026",
    licenseStatus: "EXPIRING_SOON",
    joiningDate: "05 Apr 2018",
    emergencyContactName: "Lalita Devi (Wife)",
    emergencyContactPhone: "+91 91220 11223",
    rating: 4.7,
    tripsCompleted: 510,
    todayTrips: 0,
    cancellationRate: "1.4%",
    totalEarnings: "₹5,22,000",
    status: "OFF_DUTY",
    assignedVehicleId: "VEH-111",
    assignedVehiclePlate: "BR01 VW 7788",
    vehicleModel: "Maruti Ertiga ZXI",
    experience: "8 Yrs",
  },
  {
    id: "DRV-112",
    name: "Shyam Sundar Singh",
    phone: "+91 94703 11992",
    email: "shyam.singh.drv@patnacabs.in",
    address: "Sheikhpura, Bailey Road, Patna - 800014",
    dob: "15 Aug 1978",
    licenseNumber: "BR-012013004455",
    licenseType: "Commercial HMV",
    licenseExpiry: "25 Jan 2028",
    licenseStatus: "VALID",
    joiningDate: "12 Jan 2015",
    emergencyContactName: "Kishori Singh (Son)",
    emergencyContactPhone: "+91 94703 88112",
    rating: 4.9,
    tripsCompleted: 1350,
    todayTrips: 4,
    cancellationRate: "0.3%",
    totalEarnings: "₹14,90,000",
    status: "ON_TRIP",
    assignedVehicleId: "VEH-112",
    assignedVehiclePlate: "BR01 XY 9900",
    vehicleModel: "Toyota Innova Crysta",
    experience: "14 Yrs",
  },
];

// 12 Comprehensive Realistic Vehicles
export const initialVehicles: Vehicle[] = [
  {
    id: "VEH-101",
    plateNumber: "BR01 AB 1234",
    model: "Toyota Etios",
    category: "Sedan",
    year: 2023,
    seats: 4,
    luggageCapacity: 2,
    hasAC: true,
    fuelType: "Diesel",
    color: "Pearl White",
    status: "ASSIGNED",
    assignedDriverName: "Amit Kumar",
    assignedDriverId: "DRV-101",
    assignedDriverPhone: "+91 98765 11001",
    todayTrips: 3,
    fitnessExpiry: "12 Oct 2027",
    fitnessStatus: "VALID",
    insuranceExpiry: "15 Jan 2027",
    insuranceStatus: "VALID",
    permitExpiry: "10 Nov 2027",
    permitStatus: "VALID",
    pucExpiry: "18 Dec 2026",
    pucStatus: "VALID",
    maintenanceHistory: [
      { id: "MNT-1", date: "02 Aug 2026", type: "Regular Service", cost: 4200, description: "10,000 km periodic inspection & oil top-up.", provider: "Toyota Patna Dealership" },
      { id: "MNT-2", date: "12 Jul 2026", type: "Oil Change", cost: 1800, description: "Engine synthetic lubricant flush.", provider: "Castrol Express Hub" },
      { id: "MNT-3", date: "18 Jun 2026", type: "Brake Inspection", cost: 1200, description: "Front pad wear check and calibration.", provider: "City Motor Works" },
    ],
  },
  {
    id: "VEH-102",
    plateNumber: "BR01 CD 5678",
    model: "Maruti Dzire",
    category: "Sedan",
    year: 2023,
    seats: 4,
    luggageCapacity: 2,
    hasAC: true,
    fuelType: "CNG + Petrol",
    color: "Silky Silver",
    status: "ON_TRIP",
    assignedDriverName: "Suresh Kumar",
    assignedDriverId: "DRV-102",
    assignedDriverPhone: "+91 98765 22002",
    todayTrips: 4,
    fitnessExpiry: "20 Nov 2027",
    fitnessStatus: "VALID",
    insuranceExpiry: "10 Feb 2027",
    insuranceStatus: "VALID",
    permitExpiry: "15 Jan 2027",
    permitStatus: "VALID",
    pucExpiry: "04 Nov 2026",
    pucStatus: "EXPIRING_SOON",
    maintenanceHistory: [
      { id: "MNT-1", date: "24 Jul 2026", type: "CNG Kit Inspection", cost: 2500, description: "Hydro-testing and cylinder leak inspection.", provider: "Maruti True Value" },
      { id: "MNT-2", date: "10 May 2026", type: "Tire Rotation", cost: 900, description: "Wheel alignment and tire pressure tuning.", provider: "Bridgestone Patna" },
    ],
  },
  {
    id: "VEH-103",
    plateNumber: "BR01 EF 5678",
    model: "Toyota Innova",
    category: "Innova",
    year: 2024,
    seats: 7,
    luggageCapacity: 4,
    hasAC: true,
    fuelType: "Diesel",
    color: "Super White",
    status: "ASSIGNED",
    assignedDriverName: "Rakesh Kumar",
    assignedDriverId: "DRV-103",
    assignedDriverPhone: "+91 98765 33003",
    todayTrips: 2,
    fitnessExpiry: "15 Mar 2028",
    fitnessStatus: "VALID",
    insuranceExpiry: "01 Mar 2027",
    insuranceStatus: "VALID",
    permitExpiry: "20 Feb 2028",
    permitStatus: "VALID",
    pucExpiry: "12 Jan 2027",
    pucStatus: "VALID",
    maintenanceHistory: [
      { id: "MNT-1", date: "15 Jun 2026", type: "First Periodic Service", cost: 3500, description: "Factory authorized 5000 km checkup.", provider: "Anand Toyota Patna" },
    ],
  },
  {
    id: "VEH-104",
    plateNumber: "BR01 GH 9012",
    model: "Toyota Etios",
    category: "Sedan",
    year: 2022,
    seats: 4,
    luggageCapacity: 2,
    hasAC: true,
    fuelType: "Diesel",
    color: "Classic Grey",
    status: "ON_TRIP",
    assignedDriverName: "Manoj Yadav",
    assignedDriverId: "DRV-104",
    assignedDriverPhone: "+91 98350 44123",
    todayTrips: 4,
    fitnessExpiry: "04 Aug 2026",
    fitnessStatus: "EXPIRING_SOON",
    insuranceExpiry: "10 Nov 2026",
    insuranceStatus: "EXPIRING_SOON",
    permitExpiry: "12 Sep 2026",
    permitStatus: "EXPIRING_SOON",
    pucExpiry: "15 Aug 2026",
    pucStatus: "EXPIRING_SOON",
    maintenanceHistory: [
      { id: "MNT-1", date: "10 Jul 2026", type: "AC Gas Refill", cost: 2200, description: "Coolant top-up and cabin filter replacement.", provider: "Patna Cooling Centre" },
    ],
  },
  {
    id: "VEH-105",
    plateNumber: "BR01 PB 4821",
    model: "Toyota Innova Crysta",
    category: "Innova",
    year: 2024,
    seats: 7,
    luggageCapacity: 4,
    hasAC: true,
    fuelType: "Diesel",
    color: "Garnet Red",
    status: "ON_TRIP",
    assignedDriverName: "Sunil Kumar Singh",
    assignedDriverId: "DRV-105",
    assignedDriverPhone: "+91 94310 99881",
    todayTrips: 3,
    fitnessExpiry: "22 Mar 2029",
    fitnessStatus: "VALID",
    insuranceExpiry: "20 Feb 2027",
    insuranceStatus: "VALID",
    permitExpiry: "18 Mar 2029",
    permitStatus: "VALID",
    pucExpiry: "10 Mar 2027",
    pucStatus: "VALID",
    maintenanceHistory: [
      { id: "MNT-1", date: "01 Jul 2026", type: "General Tuning", cost: 1500, description: "Suspension check and fluid check.", provider: "Anand Toyota Patna" },
    ],
  },
  {
    id: "VEH-106",
    plateNumber: "BR01 JK 3456",
    model: "Maruti Ertiga",
    category: "SUV",
    year: 2023,
    seats: 6,
    luggageCapacity: 3,
    hasAC: true,
    fuelType: "CNG + Petrol",
    color: "Magma Grey",
    status: "ASSIGNED",
    assignedDriverName: "Sanjay Paswan",
    assignedDriverId: "DRV-106",
    assignedDriverPhone: "+91 91223 88190",
    todayTrips: 1,
    fitnessExpiry: "18 Sep 2028",
    fitnessStatus: "VALID",
    insuranceExpiry: "05 Apr 2027",
    insuranceStatus: "VALID",
    permitExpiry: "12 May 2028",
    permitStatus: "VALID",
    pucExpiry: "14 Jan 2027",
    pucStatus: "VALID",
    maintenanceHistory: [
      { id: "MNT-1", date: "18 May 2026", type: "Brake Pad Replacement", cost: 2800, description: "OEM replacement for rear drum & front disk.", provider: "Maruti Service Point" },
    ],
  },
  {
    id: "VEH-107",
    plateNumber: "BR01 MN 7890",
    model: "Maruti Dzire",
    category: "Sedan",
    year: 2021,
    seats: 4,
    luggageCapacity: 2,
    hasAC: true,
    fuelType: "CNG",
    color: "Arctic White",
    status: "ASSIGNED",
    assignedDriverName: "Vikash Sharma",
    assignedDriverId: "DRV-107",
    assignedDriverPhone: "+91 93040 11223",
    todayTrips: 2,
    fitnessExpiry: "10 May 2026",
    fitnessStatus: "EXPIRING_SOON",
    insuranceExpiry: "12 Dec 2026",
    insuranceStatus: "VALID",
    permitExpiry: "15 Oct 2026",
    permitStatus: "EXPIRING_SOON",
    pucExpiry: "20 Sep 2026",
    pucStatus: "EXPIRING_SOON",
    maintenanceHistory: [
      { id: "MNT-1", date: "05 Jun 2026", type: "Suspension Bushing", cost: 3800, description: "Front arm bushes changed.", provider: "Alankar Motors" },
    ],
  },
  {
    id: "VEH-108",
    plateNumber: "BR01 PQ 1122",
    model: "Hyundai Aura",
    category: "Sedan",
    year: 2022,
    seats: 4,
    luggageCapacity: 2,
    hasAC: true,
    fuelType: "Petrol",
    color: "Titan Grey",
    status: "AVAILABLE",
    assignedDriverName: "Deepak Choudhary",
    assignedDriverId: "DRV-108",
    assignedDriverPhone: "+91 94701 44556",
    todayTrips: 1,
    fitnessExpiry: "14 Jun 2027",
    fitnessStatus: "VALID",
    insuranceExpiry: "22 May 2027",
    insuranceStatus: "VALID",
    permitExpiry: "18 Jun 2027",
    permitStatus: "VALID",
    pucExpiry: "12 Dec 2026",
    pucStatus: "VALID",
    maintenanceHistory: [
      { id: "MNT-1", date: "22 Apr 2026", type: "Full Synthetic Service", cost: 4500, description: "15k periodic maintenance service.", provider: "Kundan Hyundai Patna" },
    ],
  },
  {
    id: "VEH-109",
    plateNumber: "BR01 RS 3344",
    model: "Kia Carens",
    category: "SUV",
    year: 2024,
    seats: 6,
    luggageCapacity: 3,
    hasAC: true,
    fuelType: "Diesel",
    color: "Imperial Blue",
    status: "AVAILABLE",
    assignedDriverName: "Pappu Yadav",
    assignedDriverId: "DRV-109",
    assignedDriverPhone: "+91 94312 33445",
    todayTrips: 3,
    fitnessExpiry: "10 Jan 2029",
    fitnessStatus: "VALID",
    insuranceExpiry: "05 Jan 2028",
    insuranceStatus: "VALID",
    permitExpiry: "14 Feb 2029",
    permitStatus: "VALID",
    pucExpiry: "28 Feb 2027",
    pucStatus: "VALID",
    maintenanceHistory: [
      { id: "MNT-1", date: "12 Jun 2026", type: "Periodic Polish & Wax", cost: 1600, description: "Interior deep clean and ceramic wax.", provider: "SpeedShine Patna" },
    ],
  },
  {
    id: "VEH-110",
    plateNumber: "BR01 TU 5566",
    model: "Force Urbania",
    category: "Tempo Traveller",
    year: 2023,
    seats: 12,
    luggageCapacity: 8,
    hasAC: true,
    fuelType: "Diesel",
    color: "Pure White",
    status: "AVAILABLE",
    assignedDriverName: "Ajay Kumar Mishra",
    assignedDriverId: "DRV-110",
    assignedDriverPhone: "+91 98352 77889",
    todayTrips: 0,
    fitnessExpiry: "28 Jul 2027",
    fitnessStatus: "VALID",
    insuranceExpiry: "14 Aug 2026",
    insuranceStatus: "EXPIRING_SOON",
    permitExpiry: "10 Jul 2027",
    permitStatus: "VALID",
    pucExpiry: "18 Sep 2026",
    pucStatus: "EXPIRING_SOON",
    maintenanceHistory: [
      { id: "MNT-1", date: "04 May 2026", type: "Air Brake Servicing", cost: 5200, description: "Air valve calibration & lining check.", provider: "Force Motors Commercial Service" },
    ],
  },
  {
    id: "VEH-111",
    plateNumber: "BR01 VW 7788",
    model: "Maruti Ertiga ZXI",
    category: "SUV",
    year: 2023,
    seats: 6,
    luggageCapacity: 3,
    hasAC: true,
    fuelType: "CNG",
    color: "Auburn Red",
    status: "MAINTENANCE",
    assignedDriverName: "Vinod Rai",
    assignedDriverId: "DRV-111",
    assignedDriverPhone: "+91 91220 66778",
    todayTrips: 0,
    fitnessExpiry: "19 Nov 2028",
    fitnessStatus: "VALID",
    insuranceExpiry: "11 Oct 2026",
    insuranceStatus: "EXPIRING_SOON",
    permitExpiry: "22 Nov 2028",
    permitStatus: "VALID",
    pucExpiry: "10 Oct 2026",
    pucStatus: "EXPIRING_SOON",
    maintenanceHistory: [
      { id: "MNT-1", date: "07 Aug 2026", type: "Clutch Plate Overhaul", cost: 6800, description: "Clutch pressure plate replacement in progress.", provider: "Alankar Maruti Bodh Workshop" },
    ],
  },
  {
    id: "VEH-112",
    plateNumber: "BR01 XY 9900",
    model: "Toyota Innova Crysta",
    category: "Innova",
    year: 2023,
    seats: 7,
    luggageCapacity: 4,
    hasAC: true,
    fuelType: "Diesel",
    color: "Attitude Black",
    status: "ON_TRIP",
    assignedDriverName: "Shyam Sundar Singh",
    assignedDriverId: "DRV-112",
    assignedDriverPhone: "+91 94703 11992",
    todayTrips: 4,
    fitnessExpiry: "02 Feb 2028",
    fitnessStatus: "VALID",
    insuranceExpiry: "25 Jan 2027",
    insuranceStatus: "VALID",
    permitExpiry: "15 Jan 2028",
    permitStatus: "VALID",
    pucExpiry: "18 Feb 2027",
    pucStatus: "VALID",
    maintenanceHistory: [
      { id: "MNT-1", date: "14 Jul 2026", type: "Comprehensive 20k Service", cost: 7200, description: "Full diagnostics, brake pads, all fluid replacement.", provider: "Anand Toyota Patna" },
    ],
  },
];

// Helper to generate realistic timeline
function createBookingTimeline(
  status: BookingStatus,
  createdTime: string,
  driverName?: string
): TimelineEvent[] {
  const events: TimelineEvent[] = [
    {
      id: "TL-1",
      timestamp: createdTime,
      title: "Booking Created",
      description: "Received via customer booking channel.",
      completed: true,
    },
  ];

  if (status === "CANCELLED") {
    events.push({
      id: "TL-2",
      timestamp: "Within 15 mins",
      title: "Booking Cancelled",
      description: "Cancelled prior to trip departure.",
      completed: true,
      current: true,
    });
    return events;
  }

  if (status === "NEW") {
    events.push({
      id: "TL-2",
      timestamp: "Pending",
      title: "Booking Confirmation",
      description: "Awaiting dispatcher approval.",
      completed: false,
      current: true,
    });
    events.push({
      id: "TL-3",
      timestamp: "Scheduled",
      title: "Driver Assignment",
      completed: false,
    });
    return events;
  }

  // Confirmed and beyond
  events.push({
    id: "TL-2",
    timestamp: "07:18 AM",
    title: "Booking Confirmed",
    description: "Verified by central control desk.",
    completed: true,
  });

  if (status === "CONFIRMED") {
    events.push({
      id: "TL-3",
      timestamp: "Pending",
      title: "Driver Assignment",
      description: "Queued in dispatch roster.",
      completed: false,
      current: true,
    });
    return events;
  }

  // Driver assigned and beyond
  events.push({
    id: "TL-3",
    timestamp: "07:25 AM",
    title: "Driver Assigned",
    description: `Allocated to ${driverName || "Chauffeur"}.`,
    completed: true,
  });

  if (status === "DRIVER_ASSIGNED") {
    events.push({
      id: "TL-4",
      timestamp: "En Route",
      title: "Driver Arriving at Pickup",
      description: "Driver dispatched to customer location.",
      completed: false,
      current: true,
    });
    return events;
  }

  // Driver arrived and beyond
  events.push({
    id: "TL-4",
    timestamp: "08:12 AM",
    title: "Driver Arrived",
    description: "Vehicle stationed at pickup point.",
    completed: true,
  });

  if (status === "DRIVER_ARRIVED") {
    events.push({
      id: "TL-5",
      timestamp: "Ready",
      title: "Trip Start",
      description: "Passenger boarding vehicle.",
      completed: false,
      current: true,
    });
    return events;
  }

  // On trip and beyond
  events.push({
    id: "TL-5",
    timestamp: "08:18 AM",
    title: "Trip Started",
    description: "En route to destination.",
    completed: true,
  });

  if (status === "ON_TRIP") {
    events.push({
      id: "TL-6",
      timestamp: "In Transit",
      title: "Trip Completion",
      description: "Traveling along designated route.",
      completed: false,
      current: true,
    });
    return events;
  }

  // Completed
  events.push({
    id: "TL-6",
    timestamp: "09:02 AM",
    title: "Trip Completed",
    description: "Arrived at destination safely. Fare settled.",
    completed: true,
    current: true,
  });

  return events;
}

// 48 Realistic Mock Bookings across our customer and fleet ecosystem
export const initialBookings: Booking[] = [
  // 1. PAT-2026-8812 (DRIVER_ASSIGNED)
  {
    id: "PAT-2026-8812",
    customerId: "CUST-101",
    customerName: "Rahul Kumar",
    customerPhone: "+91 98765 43210",
    customerEmail: "rahul.kumar@gmail.com",
    customerType: "retail",
    customerCity: "Patna (Boring Road)",
    customerTotalTrips: 14,
    customerLifetimeSpend: "₹18,500",
    pickupLocation: "Patna Airport",
    dropLocation: "Boring Road",
    pickupDate: "08 Aug 2026",
    pickupTime: "08:30 AM",
    tripType: "Airport",
    vehicleCategory: "Sedan",
    passengers: 2,
    luggage: 2,
    estimatedDistance: "12.4 km",
    estimatedDuration: "32 min",
    fare: 1200,
    advance: 500,
    remaining: 700,
    paymentStatus: "PARTIAL",
    paymentMethod: "Cash",
    status: "DRIVER_ASSIGNED",
    source: "Customer Portal",
    driverId: "DRV-101",
    driverName: "Amit Kumar",
    driverPhone: "+91 98765 11001",
    driverRating: 4.8,
    driverLicense: "BR-012018001101",
    vehicleId: "VEH-101",
    vehiclePlate: "BR01 AB 1234",
    vehicleModel: "Toyota Etios",
    specialInstructions: "Flight 6E-2412 arrival. Needs luggage support at terminal gate 2.",
    createdAt: "08 Aug 2026 · 07:12 AM",
    timeline: createBookingTimeline("DRIVER_ASSIGNED", "08 Aug 2026 · 07:12 AM", "Amit Kumar"),
  },

  // 2. PAT-2026-8813 (ON_TRIP)
  {
    id: "PAT-2026-8813",
    customerId: "CUST-103",
    customerName: "Priya Sharma",
    customerPhone: "+91 98350 19283",
    customerEmail: "priya.sharma@yahoo.com",
    customerType: "retail",
    customerCity: "Patna (Rajendra Nagar)",
    customerTotalTrips: 8,
    customerLifetimeSpend: "₹22,100",
    pickupLocation: "Patna",
    dropLocation: "Gaya",
    pickupDate: "08 Aug 2026",
    pickupTime: "10:30 AM",
    tripType: "Outstation",
    vehicleCategory: "SUV",
    passengers: 3,
    luggage: 3,
    estimatedDistance: "104.0 km",
    estimatedDuration: "2 hr 45 min",
    fare: 2400,
    advance: 1000,
    remaining: 1400,
    paymentStatus: "PARTIAL",
    paymentMethod: "UPI",
    status: "ON_TRIP",
    source: "Dispatcher Direct",
    driverId: "DRV-102",
    driverName: "Suresh Kumar",
    driverPhone: "+91 98765 22002",
    driverRating: 4.7,
    driverLicense: "BR-012017002202",
    vehicleId: "VEH-102",
    vehiclePlate: "BR01 CD 5678",
    vehicleModel: "Maruti Dzire",
    specialInstructions: "Direct transit to Bodh Gaya Mahabodhi Temple.",
    createdAt: "08 Aug 2026 · 08:00 AM",
    timeline: createBookingTimeline("ON_TRIP", "08 Aug 2026 · 08:00 AM", "Suresh Kumar"),
  },

  // 3. PAT-2026-8814 (NEW)
  {
    id: "PAT-2026-8814",
    customerId: "CUST-106",
    customerName: "Amit Singh",
    customerPhone: "+91 94312 88401",
    customerEmail: "amit.singh@tcs.com",
    customerType: "retail",
    customerCity: "Patna (Patliputra)",
    customerTotalTrips: 11,
    customerLifetimeSpend: "₹16,800",
    pickupLocation: "Boring Road",
    dropLocation: "Patna Junction",
    pickupDate: "08 Aug 2026",
    pickupTime: "02:15 PM",
    tripType: "Local",
    vehicleCategory: "Sedan",
    passengers: 1,
    luggage: 1,
    estimatedDistance: "5.2 km",
    estimatedDuration: "18 min",
    fare: 450,
    advance: 0,
    remaining: 450,
    paymentStatus: "PENDING",
    paymentMethod: "Cash",
    status: "NEW",
    source: "Customer Portal",
    specialInstructions: "Train departure Vande Bharat Express at 03:00 PM.",
    createdAt: "08 Aug 2026 · 09:10 AM",
    timeline: createBookingTimeline("NEW", "08 Aug 2026 · 09:10 AM"),
  },

  // 4. PAT-2026-8815 (CONFIRMED)
  {
    id: "PAT-2026-8815",
    customerId: "CUST-107",
    customerName: "Dr. Alok Verma",
    customerPhone: "+91 94700 33419",
    customerEmail: "dr.alokverma@aiims.edu",
    customerType: "retail",
    customerCity: "Patna (Danapur)",
    customerTotalTrips: 22,
    customerLifetimeSpend: "₹31,500",
    pickupLocation: "Danapur Station",
    dropLocation: "Kankarbagh",
    pickupDate: "08 Aug 2026",
    pickupTime: "03:45 PM",
    tripType: "Local",
    vehicleCategory: "Sedan",
    passengers: 2,
    luggage: 1,
    estimatedDistance: "11.8 km",
    estimatedDuration: "35 min",
    fare: 650,
    advance: 650,
    remaining: 0,
    paymentStatus: "PAID",
    paymentMethod: "UPI",
    status: "CONFIRMED",
    source: "Phone Reservation",
    createdAt: "08 Aug 2026 · 09:45 AM",
    timeline: createBookingTimeline("CONFIRMED", "08 Aug 2026 · 09:45 AM"),
  },

  // 5. PAT-2026-8816 (DRIVER_ARRIVED)
  {
    id: "PAT-2026-8816",
    customerId: "CUST-104",
    customerName: "Hotel Maurya Concierge",
    customerPhone: "+91 612 2201000",
    customerEmail: "concierge@hotelmaurya.com",
    customerType: "corporate",
    customerCity: "South Gandhi Maidan, Patna",
    customerTotalTrips: 340,
    customerLifetimeSpend: "₹4,12,000",
    pickupLocation: "Hotel Maurya",
    dropLocation: "Patna Airport",
    pickupDate: "08 Aug 2026",
    pickupTime: "11:00 AM",
    tripType: "Airport",
    vehicleCategory: "Innova",
    passengers: 4,
    luggage: 4,
    estimatedDistance: "8.5 km",
    estimatedDuration: "25 min",
    fare: 1500,
    advance: 1500,
    remaining: 0,
    paymentStatus: "PAID",
    paymentMethod: "Corporate Credit",
    status: "DRIVER_ARRIVED",
    source: "Corporate Desk",
    driverId: "DRV-103",
    driverName: "Rakesh Kumar",
    driverPhone: "+91 98765 33003",
    driverRating: 4.9,
    driverLicense: "BR-012019003303",
    vehicleId: "VEH-103",
    vehiclePlate: "BR01 EF 5678",
    vehicleModel: "Toyota Innova",
    specialInstructions: "VIP Executive Guest Mr. Singhania.",
    createdAt: "08 Aug 2026 · 08:30 AM",
    timeline: createBookingTimeline("DRIVER_ARRIVED", "08 Aug 2026 · 08:30 AM", "Rakesh Kumar"),
  },

  // 6. PAT-2026-8817 (ON_TRIP)
  {
    id: "PAT-2026-8817",
    customerId: "CUST-108",
    customerName: "ITC Limited Patna Desk",
    customerPhone: "+91 91223 99012",
    customerEmail: "v.malhotra@itc.in",
    customerType: "corporate",
    customerCity: "Exhibition Road, Patna",
    customerTotalTrips: 45,
    customerLifetimeSpend: "₹88,400",
    pickupLocation: "Patna",
    dropLocation: "Muzaffarpur",
    pickupDate: "08 Aug 2026",
    pickupTime: "07:30 AM",
    tripType: "Outstation",
    vehicleCategory: "Innova",
    passengers: 5,
    luggage: 4,
    estimatedDistance: "76.5 km",
    estimatedDuration: "1 hr 55 min",
    fare: 3200,
    advance: 3200,
    remaining: 0,
    paymentStatus: "PAID",
    paymentMethod: "Corporate Credit",
    status: "ON_TRIP",
    source: "Corporate Desk",
    driverId: "DRV-105",
    driverName: "Sunil Kumar Singh",
    driverPhone: "+91 94310 99881",
    driverRating: 5.0,
    driverLicense: "BR-012015003411",
    vehicleId: "VEH-105",
    vehiclePlate: "BR01 PB 4821",
    vehicleModel: "Toyota Innova Crysta",
    specialInstructions: "Plant visit at Muzaffarpur Industrial Estate.",
    createdAt: "08 Aug 2026 · 06:45 AM",
    timeline: createBookingTimeline("ON_TRIP", "08 Aug 2026 · 06:45 AM", "Sunil Kumar Singh"),
  },

  // 7. PAT-2026-8818 (ON_TRIP)
  {
    id: "PAT-2026-8818",
    customerId: "CUST-102",
    customerName: "Medanta Hospital Logistics",
    customerPhone: "+91 94310 55100",
    customerEmail: "logistics@medanta.org",
    customerType: "corporate",
    customerCity: "Kankarbagh, Patna",
    customerTotalTrips: 182,
    customerLifetimeSpend: "₹2,45,600",
    pickupLocation: "Kankarbagh",
    dropLocation: "Patna Airport",
    pickupDate: "08 Aug 2026",
    pickupTime: "09:15 AM",
    tripType: "Airport",
    vehicleCategory: "Sedan",
    passengers: 2,
    luggage: 2,
    estimatedDistance: "10.4 km",
    estimatedDuration: "30 min",
    fare: 800,
    advance: 800,
    remaining: 0,
    paymentStatus: "PAID",
    paymentMethod: "Corporate Credit",
    status: "ON_TRIP",
    source: "Corporate Desk",
    driverId: "DRV-104",
    driverName: "Manoj Yadav",
    driverPhone: "+91 98350 44123",
    driverRating: 4.8,
    driverLicense: "BR-012016001290",
    vehicleId: "VEH-104",
    vehiclePlate: "BR01 GH 9012",
    vehicleModel: "Toyota Etios",
    createdAt: "08 Aug 2026 · 08:15 AM",
    timeline: createBookingTimeline("ON_TRIP", "08 Aug 2026 · 08:15 AM", "Manoj Yadav"),
  },

  // 8. PAT-2026-8819 (ON_TRIP)
  {
    id: "PAT-2026-8819",
    customerId: "CUST-113",
    customerName: "IIT Patna Guest House",
    customerPhone: "+91 611 5233000",
    customerEmail: "guesthouse@iitp.ac.in",
    customerType: "corporate",
    customerCity: "Bihta, Patna",
    customerTotalTrips: 112,
    customerLifetimeSpend: "₹2,10,500",
    pickupLocation: "Bihta IIT",
    dropLocation: "Patna Airport",
    pickupDate: "08 Aug 2026",
    pickupTime: "08:45 AM",
    tripType: "Corporate",
    vehicleCategory: "Innova",
    passengers: 4,
    luggage: 4,
    estimatedDistance: "34.2 km",
    estimatedDuration: "50 min",
    fare: 1800,
    advance: 1800,
    remaining: 0,
    paymentStatus: "PAID",
    paymentMethod: "Corporate Credit",
    status: "ON_TRIP",
    source: "Corporate Desk",
    driverId: "DRV-112",
    driverName: "Shyam Sundar Singh",
    driverPhone: "+91 94703 11992",
    driverRating: 4.9,
    driverLicense: "BR-012013004455",
    vehicleId: "VEH-112",
    vehiclePlate: "BR01 XY 9900",
    vehicleModel: "Toyota Innova Crysta",
    createdAt: "08 Aug 2026 · 07:30 AM",
    timeline: createBookingTimeline("ON_TRIP", "08 Aug 2026 · 07:30 AM", "Shyam Sundar Singh"),
  },

  // 9. PAT-2026-8820 (NEW)
  {
    id: "PAT-2026-8820",
    customerId: "CUST-105",
    customerName: "Neha Verma",
    customerPhone: "+91 98350 44123",
    customerEmail: "neha.verma@outlook.com",
    customerType: "retail",
    customerCity: "Patna (Bailey Road)",
    customerTotalTrips: 6,
    customerLifetimeSpend: "₹14,200",
    pickupLocation: "Bailey Road",
    dropLocation: "Patna City",
    pickupDate: "08 Aug 2026",
    pickupTime: "04:30 PM",
    tripType: "Local",
    vehicleCategory: "Sedan",
    passengers: 2,
    luggage: 1,
    estimatedDistance: "14.5 km",
    estimatedDuration: "42 min",
    fare: 600,
    advance: 0,
    remaining: 600,
    paymentStatus: "PENDING",
    paymentMethod: "UPI",
    status: "NEW",
    source: "Customer Portal",
    createdAt: "08 Aug 2026 · 10:15 AM",
    timeline: createBookingTimeline("NEW", "08 Aug 2026 · 10:15 AM"),
  },

  // 10. PAT-2026-8821 (CONFIRMED)
  {
    id: "PAT-2026-8821",
    customerId: "CUST-109",
    customerName: "Rajesh Ranjan",
    customerPhone: "+91 94314 55667",
    customerEmail: "rajesh.ranjan@bihargov.in",
    customerType: "retail",
    customerCity: "Patna (Secretariat)",
    customerTotalTrips: 19,
    customerLifetimeSpend: "₹29,800",
    pickupLocation: "Patna",
    dropLocation: "Rajgir",
    pickupDate: "09 Aug 2026",
    pickupTime: "06:00 AM",
    tripType: "Outstation",
    vehicleCategory: "SUV",
    passengers: 4,
    luggage: 3,
    estimatedDistance: "102.0 km",
    estimatedDuration: "2 hr 40 min",
    fare: 3500,
    advance: 1000,
    remaining: 2500,
    paymentStatus: "PARTIAL",
    paymentMethod: "UPI",
    status: "CONFIRMED",
    source: "Phone Reservation",
    createdAt: "08 Aug 2026 · 10:30 AM",
    timeline: createBookingTimeline("CONFIRMED", "08 Aug 2026 · 10:30 AM"),
  },

  // 11. PAT-2026-8822 (CANCELLED)
  {
    id: "PAT-2026-8822",
    customerId: "CUST-110",
    customerName: "Ananya Roy",
    customerPhone: "+91 98351 22334",
    customerEmail: "ananya.roy@deloitte.com",
    customerType: "retail",
    customerCity: "Patna (SK Puri)",
    customerTotalTrips: 9,
    customerLifetimeSpend: "₹15,400",
    pickupLocation: "SK Puri",
    dropLocation: "Patna Junction",
    pickupDate: "08 Aug 2026",
    pickupTime: "06:15 AM",
    tripType: "Local",
    vehicleCategory: "Sedan",
    passengers: 1,
    luggage: 1,
    estimatedDistance: "4.5 km",
    estimatedDuration: "15 min",
    fare: 400,
    advance: 0,
    remaining: 400,
    paymentStatus: "PENDING",
    paymentMethod: "Cash",
    status: "CANCELLED",
    source: "Customer Portal",
    cancellationReason: "Passenger cancelled trip",
    cancellationNotes: "Flight was rescheduled to evening slot.",
    createdAt: "08 Aug 2026 · 05:45 AM",
    timeline: createBookingTimeline("CANCELLED", "08 Aug 2026 · 05:45 AM"),
  },

  // 12. PAT-2026-8823 (DRIVER_ASSIGNED)
  {
    id: "PAT-2026-8823",
    customerId: "CUST-111",
    customerName: "Vikramaditya Sahay",
    customerPhone: "+91 94310 77890",
    customerEmail: "v.sahay@tatamotors.com",
    customerType: "retail",
    customerCity: "Patna (Bailey Road)",
    customerTotalTrips: 15,
    customerLifetimeSpend: "₹24,500",
    pickupLocation: "Bailey Road",
    dropLocation: "Gaya",
    pickupDate: "08 Aug 2026",
    pickupTime: "01:30 PM",
    tripType: "Outstation",
    vehicleCategory: "SUV",
    passengers: 4,
    luggage: 3,
    estimatedDistance: "104.0 km",
    estimatedDuration: "2 hr 45 min",
    fare: 2600,
    advance: 1000,
    remaining: 1600,
    paymentStatus: "PARTIAL",
    paymentMethod: "UPI",
    status: "DRIVER_ASSIGNED",
    source: "Customer Portal",
    driverId: "DRV-106",
    driverName: "Sanjay Paswan",
    driverPhone: "+91 91223 88190",
    driverRating: 4.7,
    driverLicense: "BR-012019007623",
    vehicleId: "VEH-106",
    vehiclePlate: "BR01 JK 3456",
    vehicleModel: "Maruti Ertiga",
    specialInstructions: "Pickup near Pillar No 54, Bailey Road.",
    createdAt: "08 Aug 2026 · 10:45 AM",
    timeline: createBookingTimeline("DRIVER_ASSIGNED", "08 Aug 2026 · 10:45 AM", "Sanjay Paswan"),
  },

  // 13. PAT-2026-8824 (DRIVER_ASSIGNED)
  {
    id: "PAT-2026-8824",
    customerId: "CUST-112",
    customerName: "Pooja Singhania",
    customerPhone: "+91 98352 66778",
    customerEmail: "pooja.singhania@gmail.com",
    customerType: "retail",
    customerCity: "Patna (Patliputra)",
    customerTotalTrips: 7,
    customerLifetimeSpend: "₹11,200",
    pickupLocation: "Patna Airport",
    dropLocation: "Boring Road",
    pickupDate: "08 Aug 2026",
    pickupTime: "05:15 PM",
    tripType: "Airport",
    vehicleCategory: "Sedan",
    passengers: 2,
    luggage: 2,
    estimatedDistance: "12.4 km",
    estimatedDuration: "32 min",
    fare: 900,
    advance: 900,
    remaining: 0,
    paymentStatus: "PAID",
    paymentMethod: "UPI",
    status: "DRIVER_ASSIGNED",
    source: "Phone Reservation",
    driverId: "DRV-107",
    driverName: "Vikash Sharma",
    driverPhone: "+91 93040 11223",
    driverRating: 4.8,
    driverLicense: "BR-012021008910",
    vehicleId: "VEH-107",
    vehiclePlate: "BR01 MN 7890",
    vehicleModel: "Maruti Dzire",
    specialInstructions: "Indigo 6E-502 arrivals terminal pickup.",
    createdAt: "08 Aug 2026 · 11:00 AM",
    timeline: createBookingTimeline("DRIVER_ASSIGNED", "08 Aug 2026 · 11:00 AM", "Vikash Sharma"),
  },

  // 14. PAT-2026-8825 (CANCELLED with REFUNDED payment)
  {
    id: "PAT-2026-8825",
    customerId: "CUST-106",
    customerName: "Amit Singh",
    customerPhone: "+91 94312 88401",
    customerEmail: "amit.singh@tcs.com",
    customerType: "retail",
    customerCity: "Patna (Patliputra)",
    customerTotalTrips: 11,
    customerLifetimeSpend: "₹16,800",
    pickupLocation: "Boring Road",
    dropLocation: "Patna Junction",
    pickupDate: "07 Aug 2026",
    pickupTime: "03:00 PM",
    tripType: "Local",
    vehicleCategory: "Sedan",
    passengers: 1,
    luggage: 1,
    estimatedDistance: "5.2 km",
    estimatedDuration: "18 min",
    fare: 500,
    advance: 0,
    remaining: 0,
    paymentStatus: "REFUNDED",
    paymentMethod: "UPI",
    status: "CANCELLED",
    source: "Customer Portal",
    cancellationReason: "Passenger cancelled before dispatch",
    cancellationNotes: "Full refund of ₹500 processed via UPI.",
    createdAt: "07 Aug 2026 · 01:15 PM",
    timeline: createBookingTimeline("CANCELLED", "07 Aug 2026 · 01:15 PM"),
  },

  // Generate 34 historical completed & cancelled trips linked cleanly across our 22 customers, 12 drivers, and 12 vehicles
  ...Array.from({ length: 34 }, (_, idx) => {
    const num = 8811 - idx;
    const isCancel = idx === 5 || idx === 18 || idx === 29;
    const customer = mockCustomers[idx % mockCustomers.length];
    const driver = initialDrivers[idx % initialDrivers.length];
    const vehicle = initialVehicles[idx % initialVehicles.length];

    const routes = [
      { from: "Patna Airport", to: "Hotel Maurya", dist: "8.5 km", time: "25 min", fare: 800, type: "Airport" as TripType },
      { from: "Boring Road", to: "Patna Junction", dist: "5.2 km", time: "18 min", fare: 450, type: "Local" as TripType },
      { from: "Kankarbagh", to: "Patna Airport", dist: "10.4 km", time: "30 min", fare: 750, type: "Airport" as TripType },
      { from: "Patna", to: "Gaya", dist: "104.0 km", time: "2 hr 45 min", fare: 2400, type: "Outstation" as TripType },
      { from: "Patna", to: "Muzaffarpur", dist: "76.5 km", time: "1 hr 55 min", fare: 2800, type: "Outstation" as TripType },
      { from: "Bailey Road", to: "Danapur Station", dist: "7.0 km", time: "22 min", fare: 550, type: "Local" as TripType },
      { from: "Exhibition Road", to: "Digha Ghat", dist: "9.2 km", time: "28 min", fare: 650, type: "Local" as TripType },
      { from: "Patna Airport", to: "Boring Road", dist: "12.4 km", time: "32 min", fare: 1200, type: "Airport" as TripType },
    ];
    const route = routes[idx % routes.length];
    const isCorp = customer.type === "corporate";

    return {
      id: `PAT-2026-${num}`,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      customerEmail: customer.email,
      customerType: customer.type,
      customerCity: customer.city,
      customerTotalTrips: customer.totalTrips,
      customerLifetimeSpend: customer.lifetimeSpend,
      pickupLocation: route.from,
      dropLocation: route.to,
      pickupDate: idx < 15 ? "07 Aug 2026" : idx < 28 ? "06 Aug 2026" : "05 Aug 2026",
      pickupTime: `${String(6 + (idx % 14)).padStart(2, "0")}:${idx % 2 === 0 ? "15" : "45"} ${
        6 + (idx % 14) >= 12 ? "PM" : "AM"
      }`,
      tripType: route.type,
      vehicleCategory: vehicle.category,
      passengers: vehicle.category === "Innova" ? 5 : 2,
      luggage: 2,
      estimatedDistance: route.dist,
      estimatedDuration: route.time,
      fare: route.fare,
      advance: isCancel ? 0 : route.fare,
      remaining: 0,
      paymentStatus: (isCancel ? "PENDING" : "PAID") as PaymentStatus,
      paymentMethod: (isCorp ? "Corporate Credit" : idx % 2 === 0 ? "UPI" : "Cash") as PaymentMethod,
      status: (isCancel ? "CANCELLED" : "COMPLETED") as BookingStatus,
      source: (isCorp ? "Corporate Desk" : "Customer Portal") as BookingSource,
      driverId: isCancel ? undefined : driver.id,
      driverName: isCancel ? undefined : driver.name,
      driverPhone: isCancel ? undefined : driver.phone,
      driverRating: isCancel ? undefined : driver.rating,
      driverLicense: isCancel ? undefined : driver.licenseNumber,
      vehicleId: isCancel ? undefined : vehicle.id,
      vehiclePlate: isCancel ? undefined : vehicle.plateNumber,
      vehicleModel: isCancel ? undefined : vehicle.model,
      cancellationReason: isCancel ? "Customer requested trip rescheduling" : undefined,
      createdAt: idx < 15 ? "07 Aug 2026 · 06:30 AM" : "06 Aug 2026 · 07:00 AM",
      timeline: createBookingTimeline(
        isCancel ? "CANCELLED" : "COMPLETED",
        idx < 15 ? "07 Aug 2026 · 06:30 AM" : "06 Aug 2026 · 07:00 AM",
        isCancel ? undefined : driver.name
      ),
    };
  }),
];

// Revenue Overview Data (Monday - Sunday)
export const mockWeeklyRevenue: RevenueDataPoint[] = [
  { day: "Mon", revenue: 32400, formattedRevenue: "₹32,400", trips: 28 },
  { day: "Tue", revenue: 28900, formattedRevenue: "₹28,900", trips: 24 },
  { day: "Wed", revenue: 35600, formattedRevenue: "₹35,600", trips: 31 },
  { day: "Thu", revenue: 31200, formattedRevenue: "₹31,200", trips: 27 },
  { day: "Fri", revenue: 38400, formattedRevenue: "₹38,400", trips: 34 },
  { day: "Sat", revenue: 28450, formattedRevenue: "₹28,450", trips: 24 },
  { day: "Sun", revenue: 22800, formattedRevenue: "₹22,800", trips: 19 },
];

// Booking Status Breakdown Data
export const mockStatusBreakdown = [
  { status: "Completed", count: 34, percentage: 70, color: "bg-emerald-600", text: "text-emerald-700" },
  { status: "On Trip", count: 5, percentage: 10, color: "bg-blue-600", text: "text-blue-700" },
  { status: "Driver Assigned", count: 1, percentage: 2, color: "bg-indigo-600", text: "text-indigo-700" },
  { status: "Confirmed", count: 2, percentage: 4, color: "bg-purple-600", text: "text-purple-700" },
  { status: "New / Pending", count: 2, percentage: 4, color: "bg-amber-600", text: "text-amber-700" },
  { status: "Cancelled", count: 4, percentage: 8, color: "bg-rose-600", text: "text-rose-700" },
];
