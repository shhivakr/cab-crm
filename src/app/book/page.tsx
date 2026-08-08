"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import {
  Car,
  Plane,
  Navigation,
  Clock,
  MapPin,
  Calendar,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  Luggage,
  Sparkles,
  Edit2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { TripType, VehicleCategory } from "@/data/mockData";
import { customerImages } from "@/data/customerContent";

function BookRideContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search parameters from URL
  const initialTripType = (searchParams.get("tripType") as TripType) || "Airport";
  const initialPickup = searchParams.get("pickup") || "Boring Road Chauraha, Patna";
  const initialDrop = searchParams.get("drop") || "Jay Prakash Narayan Airport (PAT)";
  const initialDate = searchParams.get("date") || "2026-08-08";
  const initialTime = searchParams.get("time") || "16:30";
  const initialPassengers = searchParams.get("passengers") || "2";
  const initialVehicle = (searchParams.get("vehicle") as VehicleCategory) || "Sedan";

  // State
  const [tripType, setTripType] = useState<TripType>(initialTripType);
  const [pickup, setPickup] = useState(initialPickup);
  const [drop, setDrop] = useState(initialDrop);
  const [pickupDate, setPickupDate] = useState(initialDate);
  const [pickupTime, setPickupTime] = useState(initialTime);
  const [passengers, setPassengers] = useState(initialPassengers);
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleCategory>(initialVehicle);
  const [isEditingSearch, setIsEditingSearch] = useState(false);

  // Pricing calculation matrix with realistic photography
  const pricingMatrix: Record<
    VehicleCategory,
    {
      name: string;
      models: string;
      image: string;
      seats: number;
      luggage: number;
      description: string;
      airportFare: number;
      airportBase: number;
      airportToll: number;
      airportGst: number;
      standardFare: number;
      standardBase: number;
      standardGst: number;
      badgeText: string;
      badgeVariant: "info" | "neutral" | "purple" | "success";
    }
  > = {
    Sedan: {
      name: "Sedan Class",
      models: "Toyota Etios / Maruti Dzire",
      image: customerImages.fleetSedan,
      seats: 4,
      luggage: 2,
      description: "Comfortable air-conditioned compact sedan ideal for up to 4 passengers with luggage.",
      airportFare: 650,
      airportBase: 550,
      airportToll: 70,
      airportGst: 30,
      standardFare: 1200,
      standardBase: 1140,
      standardGst: 60,
      badgeText: "Best Value",
      badgeVariant: "info",
    },
    SUV: {
      name: "SUV Class",
      models: "Maruti Ertiga / Kia Carens",
      image: customerImages.fleetSuv,
      seats: 6,
      luggage: 4,
      description: "Spacious 6-seater multi-utility vehicle with dedicated rear AC and large luggage boot.",
      airportFare: 950,
      airportBase: 835,
      airportToll: 70,
      airportGst: 45,
      standardFare: 1800,
      standardBase: 1710,
      standardGst: 90,
      badgeText: "Family Choice",
      badgeVariant: "neutral",
    },
    Innova: {
      name: "Innova Class",
      models: "Toyota Innova Crysta 2.4",
      image: customerImages.fleetInnova,
      seats: 7,
      luggage: 5,
      description: "Top-of-the-line highway MPV with captain seats, rear climate control & smooth suspension.",
      airportFare: 1400,
      airportBase: 1260,
      airportToll: 70,
      airportGst: 70,
      standardFare: 2400,
      standardBase: 2280,
      standardGst: 120,
      badgeText: "High Demand",
      badgeVariant: "info",
    },
    Premium: {
      name: "Premium Executive",
      models: "Toyota Camry / Executive Sedan",
      image: customerImages.fleetPremium,
      seats: 4,
      luggage: 3,
      description: "Luxury chauffeured sedan for corporate delegations, VIP escorts, and executive travel.",
      airportFare: 2200,
      airportBase: 2000,
      airportToll: 70,
      airportGst: 130,
      standardFare: 3500,
      standardBase: 3300,
      standardGst: 200,
      badgeText: "Executive Luxury",
      badgeVariant: "purple",
    },
    "Tempo Traveller": {
      name: "Tempo Traveller",
      models: "Force Urbania / Traveller (13-Seater)",
      image: customerImages.fleetTempo,
      seats: 13,
      luggage: 10,
      description: "Group carrier with push-back seats, personal AC vents, and large luggage capacity.",
      airportFare: 2800,
      airportBase: 2530,
      airportToll: 130,
      airportGst: 140,
      standardFare: 4200,
      standardBase: 4000,
      standardGst: 200,
      badgeText: "Group Travel",
      badgeVariant: "neutral",
    },
  };

  const isAirport = tripType === "Airport";
  const activePricing = pricingMatrix[selectedVehicle] || pricingMatrix.Sedan;
  const totalFare = isAirport ? activePricing.airportFare : activePricing.standardFare;
  const baseFare = isAirport ? activePricing.airportBase : activePricing.standardBase;
  const tollFare = isAirport ? activePricing.airportToll : 0;
  const gstFare = isAirport ? activePricing.airportGst : activePricing.standardGst;

  const handleProceedToCheckout = () => {
    const params = new URLSearchParams({
      tripType,
      pickup,
      drop,
      date: pickupDate,
      time: pickupTime,
      passengers,
      vehicle: selectedVehicle,
      fare: totalFare.toString(),
    });
    router.push(`/book/checkout?${params.toString()}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <CustomerNavbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title="Select Vehicle & Review Fare"
          description="Commercial yellow-plate vehicles with air conditioning, verified chauffeurs, and itemized quotations."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Book a Ride" },
          ]}
          badge={<Badge variant="success" dot>Live Fleet Available</Badge>}
        />

        {/* Search Itinerary Banner */}
        <div className="mt-6">
          <Card className="border-slate-200 bg-white shadow-xs">
            <CardContent className="p-4 sm:p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 flex-1 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium uppercase tracking-wider">
                      Trip Type
                    </span>
                    <span className="font-bold text-slate-900 text-sm flex items-center gap-1.5 mt-0.5">
                      {tripType === "Airport" && <Plane className="w-3.5 h-3.5 text-blue-600" />}
                      {tripType === "Outstation" && <Navigation className="w-3.5 h-3.5 text-emerald-600" />}
                      {tripType === "Local" && <Clock className="w-3.5 h-3.5 text-amber-600" />}
                      {tripType === "Corporate" && <Car className="w-3.5 h-3.5 text-purple-600" />}
                      {tripType} Transfer
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium uppercase tracking-wider">
                      Pickup Route
                    </span>
                    <span className="font-semibold text-slate-900 truncate block mt-0.5">
                      {pickup}
                    </span>
                    <span className="text-slate-500 truncate block">
                      → {drop}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium uppercase tracking-wider">
                      Pickup Schedule
                    </span>
                    <span className="font-semibold text-slate-900 block mt-0.5">
                      {pickupDate} at {pickupTime}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium uppercase tracking-wider">
                      Passengers
                    </span>
                    <span className="font-semibold text-slate-900 block mt-0.5">
                      {passengers} {Number(passengers) === 1 ? "Passenger" : "Passengers"}
                    </span>
                  </div>
                </div>

                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsEditingSearch(!isEditingSearch)}
                    leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                    rightIcon={isEditingSearch ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  >
                    {isEditingSearch ? "Close Details" : "Modify Search"}
                  </Button>
                </div>
              </div>

              {/* Inline Modify Search Drawer */}
              {isEditingSearch && (
                <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Trip Category</label>
                    <select
                      value={tripType}
                      onChange={(e) => setTripType(e.target.value as TripType)}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-2.5 py-1.5 text-xs font-medium"
                    >
                      <option value="Airport">Airport Transfer</option>
                      <option value="Outstation">Outstation Trip</option>
                      <option value="Local">Local City Rental</option>
                      <option value="Corporate">Corporate Desk</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Pickup Location</label>
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => setPickup(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-2.5 py-1.5 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Drop Location</label>
                    <input
                      type="text"
                      value={drop}
                      onChange={(e) => setDrop(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 rounded px-2.5 py-1.5 text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">Date</label>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded px-2 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">Time</label>
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded px-2 py-1.5 text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vehicle Selection Column */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Step 1: Choose Vehicle Class
            </h3>

            {/* Vehicle Options with Real Photography */}
            {(["Sedan", "SUV", "Innova", "Premium", "Tempo Traveller"] as VehicleCategory[]).map((cat) => {
              const spec = pricingMatrix[cat];
              if (!spec) return null;
              const isSelected = selectedVehicle === cat;
              const catFare = isAirport ? spec.airportFare : spec.standardFare;

              return (
                <div
                  key={cat}
                  onClick={() => setSelectedVehicle(cat)}
                  className={`p-4 sm:p-5 rounded-xl border-2 transition-all cursor-pointer bg-white ${
                    isSelected
                      ? "border-blue-600 ring-2 ring-blue-600/10 shadow-md"
                      : "border-slate-200 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-4">
                      <div className="relative w-24 h-20 sm:w-28 sm:h-20 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                        <ImageWithFallback
                          src={spec.image}
                          alt={spec.models}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-base font-bold text-slate-900">{spec.models}</h4>
                          <Badge variant={spec.badgeVariant} size="sm">
                            {spec.badgeText}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500 max-w-md">{spec.description}</p>
                        <div className="flex items-center gap-4 text-xs text-slate-600 pt-1">
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-slate-400" /> {spec.seats} Seats Max
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Luggage className="w-3.5 h-3.5 text-slate-400" /> {spec.luggage} Bags
                          </span>
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                            <ShieldCheck className="w-3.5 h-3.5" /> AC Cabin
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="text-right">
                        <div className="text-xl font-bold text-slate-900">₹{catFare.toLocaleString("en-IN")}</div>
                        <div className="text-[11px] text-slate-500">Toll & GST Included</div>
                      </div>
                      <div className="sm:mt-2">
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            isSelected
                              ? "bg-blue-600 text-white"
                              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                          }`}
                        >
                          {isSelected ? "Selected" : "Select Cab"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Quality & Safety Notes */}
            <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-100 text-xs text-blue-950 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold">Chauffeur Assurance & Zero Surge Guarantee</strong>
                <span>All rides are operated with dedicated commercial permits, speed-governed clean cabs, and verified drivers. No cancellations from driver side.</span>
              </div>
            </div>
          </div>

          {/* Fare Summary & Checkout Button */}
          <div className="lg:col-span-4 space-y-4">
            <Card className="sticky top-20 shadow-sm border-slate-200">
              <CardHeader className="pb-3 border-b border-slate-100">
                <CardTitle className="text-base font-bold">Step 2: Fare Summary</CardTitle>
                <CardDescription className="text-xs">
                  Itemized commercial tariff quotation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-4 text-xs">
                <div className="space-y-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Selected Vehicle</span>
                    <span className="font-semibold text-slate-900">{activePricing.name}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600">
                    <span>Base Fare (City / Transit)</span>
                    <span className="text-slate-900 font-medium">₹{baseFare.toLocaleString("en-IN")}</span>
                  </div>
                  {isAirport && (
                    <div className="flex items-center justify-between text-slate-600">
                      <span>Airport Toll & Terminal Entry</span>
                      <span className="text-slate-900 font-medium">₹{tollFare.toLocaleString("en-IN")}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-slate-600">
                    <span>GST (5% Tax)</span>
                    <span className="text-slate-900 font-medium">₹{gstFare.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-sm font-bold text-slate-900">
                  <span>Total Amount Payable</span>
                  <span className="text-lg text-blue-700">₹{totalFare.toLocaleString("en-IN")}.00</span>
                </div>

                <div className="pt-3">
                  <Button
                    variant="accent"
                    className="w-full font-bold text-xs shadow-xs"
                    size="md"
                    onClick={handleProceedToCheckout}
                    rightIcon={<ArrowRight className="w-4 h-4" />}
                  >
                    Proceed to Passenger Details
                  </Button>
                </div>

                <div className="pt-2 flex items-start gap-2 text-[11px] text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Free cancellation up to 1 hour prior to scheduled pickup time.</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <CustomerFooter />
    </div>
  );
}

export default function BookRidePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50">Loading booking options...</div>}>
      <BookRideContent />
    </Suspense>
  );
}
