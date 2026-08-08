"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  Car,
  Plane,
  Navigation,
  Clock,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Calendar,
  Users,
  Briefcase,
  Headphones,
  FileCheck,
  Award,
  Sparkles,
} from "lucide-react";
import { TripType } from "@/data/mockData";

export default function HomePage() {
  const router = useRouter();

  // Search Widget State
  const [tripType, setTripType] = useState<TripType>("Airport");
  const [pickup, setPickup] = useState("Boring Road Chauraha, Patna");
  const [drop, setDrop] = useState("Jay Prakash Narayan Airport (PAT)");
  const [pickupDate, setPickupDate] = useState("2026-08-08");
  const [pickupTime, setPickupTime] = useState("16:30");
  const [passengers, setPassengers] = useState("2");
  const [rentalPackage, setRentalPackage] = useState("8hr_80km");
  const [outstationMode, setOutstationMode] = useState<"one_way" | "round_trip">("one_way");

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
      setDrop("Patna City Multi-Stop");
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
      outstationMode,
    });
    router.push(`/book?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <CustomerNavbar />

      {/* Hero Section */}
      <section className="bg-slate-900 text-white border-b border-slate-800 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Hero Text */}
            <div className="lg:col-span-6 space-y-5 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-xs font-medium text-blue-300">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Patna's Verified Commercial Cab Fleet</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Reliable Airport Transfers & Outstation Cabs from Patna
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Fixed transparent pricing with zero surge fees. Clean sanitized sedans, SUVs, and Innova Crysta cabs driven by background-verified commercial chauffeurs.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/customer/bookings">
                  <Button
                    variant="outline"
                    size="md"
                    className="bg-slate-800 text-white border-slate-700 hover:bg-slate-700"
                  >
                    Track Existing Booking
                  </Button>
                </Link>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-slate-800/80 hover:bg-slate-800 text-xs font-medium text-slate-300 border border-slate-700 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                  <span>24/7 Desk: +91 98765 43210</span>
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-xs text-slate-300">
                <div>
                  <div className="text-base sm:text-lg font-bold text-white">100% Fixed</div>
                  <div className="text-slate-400 text-[11px]">No Surge Charges</div>
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white">24/7 Desk</div>
                  <div className="text-slate-400 text-[11px]">Patna Airport Hub</div>
                </div>
                <div>
                  <div className="text-base sm:text-lg font-bold text-white">Commercial</div>
                  <div className="text-slate-400 text-[11px]">Yellow Plate Cabs</div>
                </div>
              </div>
            </div>

            {/* Interactive Booking Search Widget */}
            <div className="lg:col-span-6">
              <Card className="border-slate-700 bg-slate-800/95 text-white shadow-2xl overflow-hidden">
                <CardHeader className="border-b border-slate-700/80 pb-3 bg-slate-900/50">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white text-base font-bold">Book a Cab Online</CardTitle>
                    <Badge variant="success" size="sm">Instant Quote</Badge>
                  </div>
                  <CardDescription className="text-slate-400 text-xs">
                    Guaranteed commercial fares with live vehicle allocation
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-4 sm:p-5 space-y-4">
                  {/* Trip Type Tabs */}
                  <div className="grid grid-cols-4 gap-1.5 p-1 bg-slate-900 rounded-lg border border-slate-700">
                    <button
                      type="button"
                      onClick={() => handleTripTypeChange("Airport")}
                      className={`flex flex-col items-center justify-center py-2 px-1 rounded-md text-xs font-semibold transition-all ${
                        tripType === "Airport"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                      }`}
                    >
                      <Plane className="w-3.5 h-3.5 mb-1" />
                      <span className="text-[11px] truncate">Airport</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTripTypeChange("Outstation")}
                      className={`flex flex-col items-center justify-center py-2 px-1 rounded-md text-xs font-semibold transition-all ${
                        tripType === "Outstation"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                      }`}
                    >
                      <Navigation className="w-3.5 h-3.5 mb-1" />
                      <span className="text-[11px] truncate">Outstation</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTripTypeChange("Local")}
                      className={`flex flex-col items-center justify-center py-2 px-1 rounded-md text-xs font-semibold transition-all ${
                        tripType === "Local"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 mb-1" />
                      <span className="text-[11px] truncate">Local Rental</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleTripTypeChange("Corporate")}
                      className={`flex flex-col items-center justify-center py-2 px-1 rounded-md text-xs font-semibold transition-all ${
                        tripType === "Corporate"
                          ? "bg-blue-600 text-white shadow-sm"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                      }`}
                    >
                      <Briefcase className="w-3.5 h-3.5 mb-1" />
                      <span className="text-[11px] truncate">Corporate</span>
                    </button>
                  </div>

                  <form onSubmit={handleSearchSubmit} className="space-y-3">
                    {/* Outstation sub-toggle */}
                    {tripType === "Outstation" && (
                      <div className="flex items-center gap-3 text-xs text-slate-300 bg-slate-900/60 p-2 rounded border border-slate-700">
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="radio"
                            name="outstationMode"
                            checked={outstationMode === "one_way"}
                            onChange={() => setOutstationMode("one_way")}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <span>One-Way Drop</span>
                        </label>
                        <label className="flex items-center gap-1.5 cursor-pointer">
                          <input
                            type="radio"
                            name="outstationMode"
                            checked={outstationMode === "round_trip"}
                            onChange={() => setOutstationMode("round_trip")}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <span>Round-Trip (Return)</span>
                        </label>
                      </div>
                    )}

                    {/* Local Rental duration picker */}
                    {tripType === "Local" && (
                      <div className="space-y-1">
                        <label className="block text-[11px] text-slate-300 font-medium">Rental Package</label>
                        <select
                          value={rentalPackage}
                          onChange={(e) => setRentalPackage(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-white rounded-md px-3 py-2 text-xs focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="4hr_40km">4 Hours / 40 Kilometers (Quick City Trip)</option>
                          <option value="8hr_80km">8 Hours / 80 Kilometers (Full Day Business / Shopping)</option>
                          <option value="12hr_120km">12 Hours / 120 Kilometers (Extended City & Suburbs)</option>
                        </select>
                      </div>
                    )}

                    {/* Pickup Field */}
                    <div className="space-y-1">
                      <label className="block text-[11px] text-slate-300 font-medium">
                        Pickup Location / Address
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-blue-400 absolute left-3 top-2.5" />
                        <input
                          type="text"
                          required
                          value={pickup}
                          onChange={(e) => setPickup(e.target.value)}
                          placeholder="e.g. Boring Road Chauraha, Patna"
                          className="w-full bg-slate-900 border border-slate-700 text-white rounded-md pl-9 pr-3 py-2 text-xs placeholder:text-slate-500 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    {/* Drop Field (if not local) */}
                    {tripType !== "Local" && (
                      <div className="space-y-1">
                        <label className="block text-[11px] text-slate-300 font-medium">
                          {tripType === "Airport"
                            ? "Airport Terminal / Destination"
                            : tripType === "Outstation"
                            ? "Destination City / District"
                            : "Drop Location"}
                        </label>
                        <div className="relative">
                          <Navigation className="w-4 h-4 text-emerald-400 absolute left-3 top-2.5" />
                          <input
                            type="text"
                            required
                            value={drop}
                            onChange={(e) => setDrop(e.target.value)}
                            placeholder={
                              tripType === "Airport"
                                ? "Jay Prakash Narayan Airport (PAT)"
                                : "e.g. Gaya, Bodh Gaya, Muzaffarpur, Rajgir"
                            }
                            className="w-full bg-slate-900 border border-slate-700 text-white rounded-md pl-9 pr-3 py-2 text-xs placeholder:text-slate-500 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          />
                        </div>
                      </div>
                    )}

                    {/* Date, Time & Passengers Grid */}
                    <div className="grid grid-cols-3 gap-2.5 pt-1">
                      <div className="space-y-1">
                        <label className="block text-[11px] text-slate-300 font-medium">Pickup Date</label>
                        <input
                          type="date"
                          required
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-white rounded-md px-2 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] text-slate-300 font-medium">Time</label>
                        <input
                          type="time"
                          required
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-white rounded-md px-2 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="block text-[11px] text-slate-300 font-medium">Passengers</label>
                        <select
                          value={passengers}
                          onChange={(e) => setPassengers(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-700 text-white rounded-md px-2 py-2 text-xs focus:ring-1 focus:ring-blue-500"
                        >
                          <option value="1">1 Person</option>
                          <option value="2">2 Persons</option>
                          <option value="3">3 Persons</option>
                          <option value="4">4 Persons</option>
                          <option value="6">6 (SUV)</option>
                          <option value="7">7 (Innova)</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="accent"
                        className="w-full"
                        size="md"
                        rightIcon={<ArrowRight className="w-4 h-4" />}
                      >
                        Search Available Cabs
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Commercial Transportation Services
            </h2>
            <p className="text-sm text-slate-500">
              Tailored cab solutions for individual travellers, families, and corporate executives across Bihar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:border-slate-300 transition-colors">
              <CardContent className="p-6 space-y-3">
                <div className="w-10 h-10 rounded bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                  <Plane className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">Patna Airport Transfers</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Guaranteed on-time airport pickup and drop at Jay Prakash Narayan Airport. Driver tracks flight arrival with complimentary 30 mins wait time.
                </p>
                <div className="pt-2">
                  <Link
                    href="/book?tripType=Airport"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                  >
                    Book Airport Cab <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-slate-300 transition-colors">
              <CardContent className="p-6 space-y-3">
                <div className="w-10 h-10 rounded bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <Navigation className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">Outstation One-Way & Round Trip</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Intercity highway rides to Gaya, Bodh Gaya, Muzaffarpur, Rajgir, Bhagalpur, Darbhanga, and Varanasi with experienced highway drivers.
                </p>
                <div className="pt-2">
                  <Link
                    href="/book?tripType=Outstation"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                  >
                    Check Outstation Rates <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:border-slate-300 transition-colors">
              <CardContent className="p-6 space-y-3">
                <div className="w-10 h-10 rounded bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">Hourly Local Rental Packages</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Flexible 4hr/40km, 8hr/80km, and 12hr/120km cab packages for full-day city meetings, family shopping, hospital visits, and local sightseeing.
                </p>
                <div className="pt-2">
                  <Link
                    href="/book?tripType=Local"
                    className="text-xs font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1"
                  >
                    View Rental Packages <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Fleet Categories */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Our Commercial Fleet
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Well-maintained, commercial yellow-plate vehicles with air conditioning and luggage carriers.
              </p>
            </div>
            <Link href="/book">
              <Button variant="outline" size="sm">
                View Full Fleet & Tariffs
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Sedan */}
            <Card className="border-slate-200">
              <CardContent className="p-4 space-y-3">
                <div className="h-28 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                  <Car className="w-12 h-12 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Sedan (Dzire / Etios)</h4>
                  <p className="text-xs text-slate-500">AC Sedan • 4 Passengers</p>
                </div>
                <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span>Base City Rate</span>
                    <span className="font-semibold text-slate-900">₹1,200</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Airport Transfer</span>
                    <span className="font-semibold text-slate-900">₹650 flat</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Compact SUV */}
            <Card className="border-slate-200">
              <CardContent className="p-4 space-y-3">
                <div className="h-28 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                  <Car className="w-12 h-12 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">SUV (Ertiga / Carens)</h4>
                  <p className="text-xs text-slate-500">AC 6-Seater • Family Comfort</p>
                </div>
                <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span>Base City Rate</span>
                    <span className="font-semibold text-slate-900">₹1,800</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Airport Transfer</span>
                    <span className="font-semibold text-slate-900">₹950 flat</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Premium SUV */}
            <Card className="border-slate-200">
              <CardContent className="p-4 space-y-3">
                <div className="h-28 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                  <Car className="w-12 h-12 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Premium (Innova Crysta)</h4>
                  <p className="text-xs text-slate-500">Executive 7-Seater • Luxury Long Drive</p>
                </div>
                <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span>Base City Rate</span>
                    <span className="font-semibold text-slate-900">₹2,500</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Airport Transfer</span>
                    <span className="font-semibold text-slate-900">₹1,400 flat</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tempo / Force Traveller */}
            <Card className="border-slate-200">
              <CardContent className="p-4 space-y-3">
                <div className="h-28 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                  <Users className="w-12 h-12 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Tempo Traveller (13 / 17S)</h4>
                  <p className="text-xs text-slate-500">Group Tour • Bodh Gaya & Rajgir</p>
                </div>
                <div className="text-xs text-slate-600 space-y-1 pt-1 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span>Base Outstation Rate</span>
                    <span className="font-semibold text-slate-900">₹26 / km</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Airport Transfer</span>
                    <span className="font-semibold text-slate-900">₹2,800 flat</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Trust & Safety Features */}
      <section className="py-12 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Police-Verified Drivers</h4>
                <p className="text-xs text-slate-500 mt-0.5">Background-checked commercial chauffeurs with valid commercial licenses.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">GST Input Tax Invoices</h4>
                <p className="text-xs text-slate-500 mt-0.5">Automated B2B invoices with compliant GSTIN credentials for expense claims.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Zero Surge Policy</h4>
                <p className="text-xs text-slate-500 mt-0.5">Fixed rates guaranteed at booking time regardless of rain, peak hours, or demand.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">24/7 Operations Desk</h4>
                <p className="text-xs text-slate-500 mt-0.5">Central dispatch desk tracking trips and providing live passenger assistance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CustomerFooter />
    </div>
  );
}
