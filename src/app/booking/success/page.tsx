"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import {
  CheckCircle2,
  Car,
  User,
  Phone,
  MapPin,
  Navigation,
  Calendar,
  Clock,
  Printer,
  FileText,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  AlertCircle,
} from "lucide-react";

function BookingSuccessContent() {
  const searchParams = useSearchParams();
  const { getBooking, bookings } = useOperations();

  const bookingId = searchParams.get("id") || "PAT-2026-8812";
  const booking = getBooking(bookingId) || bookings[0];

  const isDriverAssigned = Boolean(booking?.driverName);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <CustomerNavbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center space-y-3 mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mb-1">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Booking Confirmed & Dispatched
          </h1>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Your trip request has been registered in the central dispatch system. A confirmation SMS has been dispatched.
          </p>
        </div>

        <Card className="border-slate-200 shadow-sm overflow-hidden">
          {/* Header Bar */}
          <div className="bg-slate-900 text-white p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[11px] text-slate-400 font-mono uppercase tracking-wider block">
                Booking Reference Number
              </span>
              <span className="text-base sm:text-lg font-bold font-mono text-white">
                {booking?.id || bookingId}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <StatusBadge status={booking?.status || "CONFIRMED"} size="md" />
              <Badge variant="neutral" size="md" className="bg-slate-800 text-slate-200 border-slate-700">
                OTP: 4892
              </Badge>
            </div>
          </div>

          <CardContent className="p-6 space-y-6">
            {/* Driver & Assigned Cab Card */}
            {isDriverAssigned ? (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-sm">
                    {booking.driverName ? booking.driverName.slice(0, 2).toUpperCase() : "DR"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{booking.driverName}</h3>
                      <Badge variant="success" size="sm">★ {booking.driverRating || "4.9"} Verified Chauffeur</Badge>
                    </div>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">
                      Vehicle: {booking.vehicleModel || "Maruti Dzire"} •{" "}
                      <strong className="text-slate-900 font-bold">{booking.vehiclePlate || "BR 01 AB 1234"}</strong>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href={`tel:${booking.driverPhone || "+919876543210"}`}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call Driver
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4 flex items-start gap-3 text-xs text-blue-900">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <Car className="w-4 h-4" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="font-bold text-slate-900 text-xs">Chauffeur Allocation In Progress</h4>
                  <p className="text-slate-600">
                    Central dispatch control is assigning the optimal commercial cab from the fleet. You will receive an automated SMS with the driver's phone number and live vehicle registration number.
                  </p>
                </div>
              </div>
            )}

            {/* Ride Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Trip Route & Schedule
                </h4>
                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Pickup Location</span>
                      <span className="text-slate-600">{booking?.pickupLocation}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Navigation className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Drop Location</span>
                      <span className="text-slate-600">{booking?.dropLocation}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-slate-600 pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {booking?.pickupDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {booking?.pickupTime} Pickup
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 md:border-l md:border-slate-200 md:pl-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Fare & Payment Summary
                </h4>
                <div className="space-y-2 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Vehicle Class</span>
                    <span className="text-slate-900 font-medium">{booking?.vehicleCategory} Class</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passenger Name</span>
                    <span className="text-slate-900 font-medium">{booking?.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Preference</span>
                    <span className="text-slate-900 font-medium">{booking?.paymentMethod || "Cash to Driver"}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-200">
                    <span>Total Amount</span>
                    <span className="text-blue-700">₹{(booking?.fare || 650).toLocaleString("en-IN")}.00</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Link href={`/customer/bookings/${booking?.id || bookingId}`}>
                  <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    View Live Operations Sheet
                  </Button>
                </Link>
                <Link href="/customer/bookings">
                  <Button variant="ghost" size="sm">
                    All My Bookings
                  </Button>
                </Link>
              </div>

              <Link href="/">
                <Button variant="primary" size="sm">
                  Return to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>

      <CustomerFooter />
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50">Loading confirmation...</div>}>
      <BookingSuccessContent />
    </Suspense>
  );
}
