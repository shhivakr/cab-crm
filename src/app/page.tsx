"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import {
  Car,
  MapPin,
  Calendar,
  Clock,
  Users,
  ShieldCheck,
  Award,
  ArrowRight,
  Plane,
  Building,
  CheckCircle2,
  Phone,
  Luggage,
  Sparkles,
  ChevronRight,
  Star,
  Compass,
  FileText,
  BadgeCheck,
} from "lucide-react";
import { TripType, VehicleCategory } from "@/data/mockData";
import {
  customerImages,
  chauffeurs,
  testimonials,
  popularRoutes,
  fleetShowcase,
  serviceCards,
  whyChooseUsPillars,
  howItWorksSteps,
} from "@/data/customerContent";

export default function HomePage() {
  const router = useRouter();

  // Search Widget State
  const [tripType, setTripType] = useState<TripType>("Airport");
  const [pickup, setPickup] = useState("Boring Road Chauraha, Patna");
  const [drop, setDrop] = useState("Jay Prakash Narayan Airport (PAT)");
  const [pickupDate, setPickupDate] = useState("2026-08-08");
  const [pickupTime, setPickupTime] = useState("08:30");
  const [passengers, setPassengers] = useState("2");
  const [rentalPackage, setRentalPackage] = useState("8hr_80km");

  // Corporate Enquiry Modal State
  const [isCorporateModalOpen, setIsCorporateModalOpen] = useState(false);
  const [corpName, setCorpName] = useState("");
  const [corpEmail, setCorpEmail] = useState("");
  const [corpPhone, setCorpPhone] = useState("");
  const [corpCompany, setCorpCompany] = useState("");
  const [corpFleetNeeds, setCorpFleetNeeds] = useState("Executive Sedans & Innova Crysta");
  const [corpSubmitted, setCorpSubmitted] = useState(false);

  const handleTripTypeChange = (type: TripType) => {
    setTripType(type);
    if (type === "Airport") {
      setPickup("Boring Road Chauraha, Patna");
      setDrop("Jay Prakash Narayan Airport (PAT)");
    } else if (type === "Outstation") {
      setPickup("Patna Junction / Fraser Road");
      setDrop("Gaya / Bodh Gaya");
    } else if (type === "Local") {
      setPickup("Kankarbagh Main Road, Patna");
      setDrop("Patna City Full Day");
    } else if (type === "Corporate") {
      setPickup("Maurya Lok Complex, Patna");
      setDrop("Medanta Hospital / AIIMS Patna");
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      tripType,
      pickup,
      drop: tripType === "Local" ? `Local Rental (${rentalPackage.replace("_", " ")})` : drop,
      date: pickupDate,
      time: pickupTime,
      passengers,
    });
    router.push(`/book?${params.toString()}`);
  };

  const handleCorporateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCorpSubmitted(true);
    setTimeout(() => {
      setCorpSubmitted(false);
      setIsCorporateModalOpen(false);
      setCorpName("");
      setCorpEmail("");
      setCorpPhone("");
      setCorpCompany("");
    }, 2500);
  };

  const handleQuickRouteBook = (route: typeof popularRoutes[0]) => {
    const params = new URLSearchParams({
      tripType: route.from.includes("Airport") || route.to.includes("Airport") ? "Airport" : "Outstation",
      pickup: route.from,
      drop: route.to,
      date: pickupDate,
      time: pickupTime,
      passengers: "2",
    });
    router.push(`/book?${params.toString()}`);
  };

  const handleFleetCardBook = (category: VehicleCategory) => {
    const params = new URLSearchParams({
      tripType,
      pickup,
      drop,
      date: pickupDate,
      time: pickupTime,
      passengers: "2",
      vehicle: category,
    });
    router.push(`/book?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white">
      <CustomerNavbar />

      {/* 1. HERO SECTION (Photography-First 50/50 Layout) */}
      <section className="relative bg-slate-900 text-white border-b border-slate-800 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-semibold text-blue-300 tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>PATNA • BIHAR</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Reliable rides. Professional service.
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Airport transfers, local rides and outstation journeys with experienced drivers and well-maintained vehicles across Patna and Bihar.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/book">
                  <Button variant="accent" size="md" className="font-semibold shadow-md">
                    Book a Cab
                  </Button>
                </Link>
                <Link href="/customer/bookings">
                  <Button
                    variant="outline"
                    size="md"
                    className="bg-slate-800 text-white border-slate-700 hover:bg-slate-700 font-medium"
                  >
                    View My Bookings
                  </Button>
                </Link>
              </div>

              {/* Verified Trust Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-xs text-slate-300">
                <div>
                  <div className="text-lg font-bold text-white">100% Fixed</div>
                  <div className="text-slate-400 text-[11px]">Zero Surge Fares</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white">24/7 Control</div>
                  <div className="text-slate-400 text-[11px]">Patna Airport Hub</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white">Commercial</div>
                  <div className="text-slate-400 text-[11px]">Yellow Plate Cabs</div>
                </div>
              </div>
            </div>

            {/* Right Hero Photograph (45-55% desktop width) */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-72 sm:h-96 lg:h-[420px] w-full rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
                <ImageWithFallback
                  src={customerImages.heroChauffeur}
                  alt="Professional Indian Chauffeur standing beside commercial sedan in Patna"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                
                {/* Photo Badge overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-xs border border-slate-700/80 rounded-lg p-3 flex items-center justify-between text-xs text-white">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center font-bold">
                      <Car className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Commercial Chauffeur Fleet</div>
                      <div className="text-slate-300 text-[11px]">Toyota Etios, Innova Crysta & Dzire</div>
                    </div>
                  </div>
                  <span className="hidden sm:inline-block px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold border border-emerald-500/30">
                    Live Dispatch
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HERO BOOKING WIDGET (Clean Horizontal Desktop / Stacked Mobile) */}
      <section className="relative -mt-6 z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="border border-slate-200 bg-white shadow-xl rounded-xl overflow-hidden">
          {/* Trip Type Tabs */}
          <div className="flex flex-wrap border-b border-slate-100 bg-slate-50/80 p-2 gap-1.5 sm:gap-2">
            {[
              { type: "Airport", label: "Airport Transfers", icon: <Plane className="w-3.5 h-3.5" /> },
              { type: "Outstation", label: "Outstation Cabs", icon: <Compass className="w-3.5 h-3.5" /> },
              { type: "Local", label: "Local Patna Hourly", icon: <Clock className="w-3.5 h-3.5" /> },
              { type: "Corporate", label: "Corporate Desk", icon: <Building className="w-3.5 h-3.5" /> },
            ].map((tab) => (
              <button
                key={tab.type}
                type="button"
                onClick={() => handleTripTypeChange(tab.type as TripType)}
                className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  tripType === tab.type
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/60"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Booking Search Form */}
          <form onSubmit={handleSearchSubmit} className="p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
              {/* Pickup */}
              <div className="lg:col-span-3 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" /> Pickup Location
                </label>
                <input
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="e.g. Boring Road / Airport"
                  className="w-full h-10 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                  required
                />
              </div>

              {/* Drop / Package */}
              <div className="lg:col-span-3 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1 uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Destination
                </label>
                {tripType === "Local" ? (
                  <select
                    value={rentalPackage}
                    onChange={(e) => setRentalPackage(e.target.value)}
                    className="w-full h-10 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                  >
                    <option value="4hr_40km">4 Hours / 40 KM Rental</option>
                    <option value="8hr_80km">8 Hours / 80 KM (Full Day)</option>
                    <option value="12hr_120km">12 Hours / 120 KM Extended</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    value={drop}
                    onChange={(e) => setDrop(e.target.value)}
                    placeholder="e.g. Jay Prakash Narayan Airport / Gaya"
                    className="w-full h-10 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                    required
                  />
                )}
              </div>

              {/* Date */}
              <div className="lg:col-span-2 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1 uppercase tracking-wider">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" /> Date
                </label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full h-10 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                  required
                />
              </div>

              {/* Time */}
              <div className="lg:col-span-2 space-y-1">
                <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1 uppercase tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-slate-500" /> Time
                </label>
                <input
                  type="time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full h-10 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden font-medium"
                  required
                />
              </div>

              {/* Submit CTA */}
              <div className="lg:col-span-2">
                <Button type="submit" variant="accent" size="md" className="w-full h-10 font-bold text-xs shadow-xs">
                  Search Cabs
                </Button>
              </div>
            </div>
          </form>
        </Card>
      </section>

      {/* 3. TRUST / SERVICE STRIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 sm:p-5 rounded-xl bg-white border border-slate-200 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <BadgeCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Verified Drivers</h4>
              <p className="text-[11px] text-slate-500">Police verified commercial chauffeurs</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <Car className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Well-Maintained Fleet</h4>
              <p className="text-[11px] text-slate-500">Regular mechanical audits & clean AC</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Transparent Pricing</h4>
              <p className="text-[11px] text-slate-500">Fixed rate estimates with zero surge</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-700 flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">24/7 Support Desk</h4>
              <p className="text-[11px] text-slate-500">Direct control room assistance</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. POPULAR SERVICES (Photography-Driven Service Cards) */}
      <section id="popular-services" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge variant="neutral" size="sm" className="mb-2">Commercial Services</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Travel your way
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
            Tailored commercial cab solutions for airport pickups, intercity business trips, and local Patna itineraries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {serviceCards.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded">
                  {service.startingPrice}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-[11px] text-blue-600 font-semibold mb-2">
                    {service.tagline}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <ul className="space-y-1.5 mb-4 text-[11px] text-slate-500">
                    {service.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={
                    service.tripType === "Corporate"
                      ? "/#corporate-travel"
                      : `/book?tripType=${service.tripType}`
                  }
                >
                  <Button variant="outline" size="sm" className="w-full justify-between font-semibold text-xs group-hover:border-blue-600 group-hover:text-blue-600">
                    <span>{service.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FLEET SHOWCASE */}
      <section id="fleet" className="bg-slate-100/70 border-y border-slate-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <Badge variant="info" size="sm" className="mb-2">Maintained Fleet</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Choose the right vehicle
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Comfortable vehicles for solo rides, families and corporate travel.
              </p>
            </div>
            <Link href="/book">
              <Button variant="outline" size="sm" className="font-semibold text-xs">
                View Full Fleet Tariff
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fleetShowcase.map((vehicle) => (
              <div
                key={vehicle.id}
                className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden flex flex-col hover:shadow-md transition-all"
              >
                {/* Vehicle Image */}
                <div className="relative h-48 w-full bg-slate-50 overflow-hidden">
                  <ImageWithFallback
                    src={vehicle.image}
                    alt={vehicle.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-slate-900 font-bold text-xs px-2.5 py-1 rounded shadow-xs border border-slate-200">
                    {vehicle.subtitle}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-base font-bold text-slate-900">
                        {vehicle.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-500 mb-3">{vehicle.bestFor}</p>

                    {/* Specs Pills */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-[11px] text-slate-600 mb-4 text-center">
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="font-bold text-slate-900 block">{vehicle.seats} Seats</span>
                        <span className="text-[10px] text-slate-400">Capacity</span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="font-bold text-slate-900 block">{vehicle.luggage} Bags</span>
                        <span className="text-[10px] text-slate-400">Luggage</span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded">
                        <span className="font-bold text-emerald-700 block">AC Clean</span>
                        <span className="text-[10px] text-slate-400">Climate</span>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="space-y-1 mb-4 text-[11px] text-slate-500">
                      {vehicle.features.slice(0, 3).map((f, i) => (
                        <div key={i} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold block">Starting from</span>
                      <span className="text-base font-bold text-blue-700">₹{vehicle.startingFare.toLocaleString("en-IN")}</span>
                    </div>
                    <Button
                      onClick={() => handleFleetCardBook(vehicle.category as VehicleCategory)}
                      variant="primary"
                      size="sm"
                      className="font-semibold text-xs"
                    >
                      Book {vehicle.category}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US (Split Layout with Chauffeur Photo) */}
      <section id="why-choose-us" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Large Photo */}
          <div className="lg:col-span-6">
            <div className="relative h-80 sm:h-[460px] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
              <ImageWithFallback
                src={customerImages.whyChooseUs}
                alt="Pristine commercial cab fleet parked with professional chauffeurs"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white text-xs">
                <span className="px-2.5 py-1 rounded bg-blue-600 text-white font-bold text-[10px] uppercase tracking-wider inline-block mb-1">
                  Patna Operations Hub
                </span>
                <p className="font-semibold text-sm">Every trip dispatched with verified driver credentials and live GPS telemetry.</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <Badge variant="neutral" size="sm" className="mb-2">Operational Excellence</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Why choose us
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1.5">
                We combine commercial transport reliability with courteous hospitality.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyChooseUsPillars.map((pillar, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200 shadow-xs space-y-2">
                  <div className="w-8 h-8 rounded-md bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs">
                    0{idx + 1}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{pillar.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-3">
              <Link href="/book">
                <Button variant="accent" size="md" className="font-semibold text-xs">
                  Reserve Your Cab
                </Button>
              </Link>
              <a
                href="tel:+919431012345"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-slate-900 px-3 py-2"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Call Control Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS (Minimal 3 Steps) */}
      <section id="how-it-works" className="bg-slate-900 text-white py-14 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Simple 3-Step Process</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1">
              How it works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorksSteps.map((step) => (
              <div
                key={step.step}
                className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 relative overflow-hidden"
              >
                <span className="text-2xl font-mono font-bold text-blue-400 block mb-2">
                  {step.step}
                </span>
                <h3 className="text-base font-bold text-white mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CHAUFFEUR SECTION (Authentic Chauffeur Spotlight & Demo Profiles) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Chauffeur Info */}
          <div className="lg:col-span-5 space-y-5">
            <Badge variant="info" size="sm">Background Verified</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Professional drivers. Better journeys.
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every driver undergoes complete background checks, commercial license verification, and route proficiency testing across Bihar highways.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Commercial badge holders with 3+ years experience</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Courteous conduct with Hindi & English communication</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Deep local route knowledge of Patna, Gaya & highway corridors</span>
              </div>
            </div>
          </div>

          {/* Right Demo Chauffeur Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {chauffeurs.map((driver) => (
              <div
                key={driver.id}
                className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 flex flex-col items-center text-center space-y-3 hover:border-blue-300 transition-colors"
              >
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-slate-200 shadow-xs">
                  <ImageWithFallback
                    src={driver.photo}
                    alt={driver.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900">{driver.name}</h4>
                  <p className="text-[11px] text-slate-500">{driver.assignedVehicle}</p>
                </div>

                <div className="flex items-center gap-1 bg-amber-50 text-amber-800 px-2 py-0.5 rounded text-xs font-bold">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{driver.rating} Rating</span>
                </div>

                <div className="w-full pt-2 border-t border-slate-100 text-[11px] text-slate-600 space-y-0.5">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Trips</span>
                    <span className="font-semibold text-slate-800">{driver.tripsCompleted}+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Experience</span>
                    <span className="font-semibold text-slate-800">{driver.experience.split(" ")[0]} Yrs</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. AIRPORT TRANSFERS DEDICATED FEATURE */}
      <section id="airport-transfers" className="bg-slate-900 text-white py-14 border-y border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-blue-900/60 border border-blue-700/60 text-xs font-semibold text-blue-300">
                <Plane className="w-3.5 h-3.5" />
                <span>Jay Prakash Narayan International Airport (PAT)</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Airport transfers made simple.
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Guaranteed on-time pickup and drop service for Jay Prakash Narayan Airport (PAT). Chauffeur details dispatched 2 hours before flight schedule.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <span>Flight status monitoring</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <span>Terminal gate meet & greet</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <span>Luggage loading help</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                  <span>Zero night surge tariff</span>
                </div>
              </div>

              <div className="pt-3">
                <Link href="/book?tripType=Airport">
                  <Button variant="accent" size="md" className="font-semibold shadow-xs">
                    Book Airport Transfer
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-64 sm:h-80 w-full rounded-xl overflow-hidden border border-slate-700 shadow-xl">
                <ImageWithFallback
                  src={customerImages.airportTerminal}
                  alt="Airport terminal pickup transfer in Patna"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. POPULAR OUTSTATION ROUTES FROM PATNA */}
      <section id="outstation-travel" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <Badge variant="neutral" size="sm" className="mb-2">Intercity Travel</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Popular routes from Patna
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Fixed fare one-way and round-trip outstation cabs with experienced highway drivers.
            </p>
          </div>
          <Link href="/book?tripType=Outstation">
            <Button variant="outline" size="sm" className="font-semibold text-xs">
              Custom Route Booking
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularRoutes.map((route) => (
            <div
              key={route.id}
              className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <span>{route.from}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                      <span>{route.to}</span>
                    </h3>
                    <span className="text-[11px] text-slate-500">{route.highlight}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-lg mb-4">
                  <div>
                    <span className="text-slate-400 block">Distance</span>
                    <span className="font-semibold text-slate-800">{route.distance}</span>
                  </div>
                  <div className="border-l border-slate-200 pl-3">
                    <span className="text-slate-400 block">Est. Time</span>
                    <span className="font-semibold text-slate-800">{route.duration}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold block">From</span>
                  <span className="text-sm font-bold text-blue-700">₹{route.sedanFare.toLocaleString("en-IN")}</span>
                </div>
                <Button
                  onClick={() => handleQuickRouteBook(route)}
                  variant="outline"
                  size="sm"
                  className="font-semibold text-xs"
                >
                  Book Route
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. CORPORATE TRAVEL SECTION */}
      <section id="corporate-travel" className="bg-slate-100/70 border-y border-slate-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Photo */}
            <div className="lg:col-span-6">
              <div className="relative h-80 sm:h-96 w-full rounded-xl overflow-hidden border border-slate-200 shadow-md">
                <ImageWithFallback
                  src={customerImages.corporate}
                  alt="Executive passenger stepping into clean corporate cab"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 space-y-5">
              <Badge variant="purple" size="sm">Enterprise & B2B</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Corporate travel, without the operational hassle.
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Streamlined employee transit, client airport pickups, and event delegation transport with centralized GST billing and priority vehicle dispatch.
              </p>

              <div className="space-y-2.5 pt-1 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="font-medium">Monthly consolidated billing with complete GSTIN compliance</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="font-medium">Dedicated account desk and priority vehicle allocation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span className="font-medium">VIP executive fleet (Innova Crysta & Camry sedans)</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  onClick={() => setIsCorporateModalOpen(true)}
                  variant="primary"
                  size="md"
                  className="font-semibold text-xs shadow-xs"
                >
                  Request Corporate Account
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CUSTOMER TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-xl mx-auto mb-10">
          <Badge variant="neutral" size="sm" className="mb-2">Passenger Feedback</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Trusted by travelers across Bihar
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className="bg-white rounded-xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  {test.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{test.name}</h4>
                  <p className="text-[11px] text-slate-500">{test.city} • {test.route}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <section className="bg-slate-900 text-white py-14 border-t border-slate-800">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Your next ride starts here.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            Book your cab in a few simple steps with instant confirmation and guaranteed transparent fares.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link href="/book">
              <Button variant="accent" size="md" className="font-semibold shadow-md">
                Book a Cab
              </Button>
            </Link>
            <a href="tel:+919431012345">
              <Button variant="outline" size="md" className="bg-slate-800 text-white border-slate-700 hover:bg-slate-700 font-medium">
                Contact Support Desk
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* 14. FOOTER */}
      <CustomerFooter />

      {/* Corporate Enquiry Modal */}
      <Modal
        isOpen={isCorporateModalOpen}
        onClose={() => setIsCorporateModalOpen(false)}
        title="Corporate Travel Account Inquiry"
        description="Fill out your company details to set up a corporate billing account with consolidated GST invoicing."
        size="md"
      >
        {corpSubmitted ? (
          <div className="p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Enquiry Received</h3>
            <p className="text-xs text-slate-600">
              Our enterprise mobility manager will reach out within 2 hours with customized tariff sheets.
            </p>
          </div>
        ) : (
          <form onSubmit={handleCorporateSubmit} className="space-y-4">
            <Input
              label="Contact Person Name *"
              value={corpName}
              onChange={(e) => setCorpName(e.target.value)}
              placeholder="e.g. Amit Kumar"
              required
            />
            <Input
              label="Company Name *"
              value={corpCompany}
              onChange={(e) => setCorpCompany(e.target.value)}
              placeholder="e.g. Kumar Infotech Pvt Ltd"
              required
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Official Email *"
                type="email"
                value={corpEmail}
                onChange={(e) => setCorpEmail(e.target.value)}
                placeholder="amit@company.com"
                required
              />
              <Input
                label="Phone Number *"
                value={corpPhone}
                onChange={(e) => setCorpPhone(e.target.value)}
                placeholder="+91 98765 43210"
                required
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                Primary Fleet Requirement
              </label>
              <select
                value={corpFleetNeeds}
                onChange={(e) => setCorpFleetNeeds(e.target.value)}
                className="w-full h-10 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 outline-hidden font-medium"
              >
                <option value="Executive Sedans & Innova Crysta">Executive Sedans & Innova Crysta</option>
                <option value="Daily Employee Commute Vans">Daily Employee Commute Vans</option>
                <option value="Airport Pickup & Guest Delegations">Airport Pickup & Guest Delegations</option>
              </select>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsCorporateModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" className="font-semibold">
                Submit Enquiry
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
