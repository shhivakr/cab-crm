"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge, Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import {
  Car,
  MapPin,
  Calendar,
  Clock,
  Phone,
  ShieldCheck,
  Star,
  CheckCircle2,
  AlertCircle,
  FileText,
  KeyRound,
  ArrowLeft,
  XCircle,
  Download,
  Share2,
} from "lucide-react";
import { customerImages } from "@/data/customerContent";
import { BookingStatus, Driver } from "@/data/mockData";

export default function CustomerBookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { getBooking, cancelBooking, drivers } = useOperations();
  const booking = getBooking(resolvedParams.id);

  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [copiedOtp, setCopiedOtp] = useState(false);

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <CustomerNavbar />
        <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-16 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Booking Reference Not Found</h2>
          <p className="text-xs text-slate-500">
            We could not find booking #{resolvedParams.id}. Please check your booking reference number.
          </p>
          <div className="pt-2">
            <Link href="/customer/bookings">
              <Button variant="primary" size="sm">
                Return to My Bookings
              </Button>
            </Link>
          </div>
        </main>
        <CustomerFooter />
      </div>
    );
  }

  // Chauffeur profile lookup / fallback
  const foundDriver = drivers.find((d) => d.id === booking.driverId);
  const assignedDriver = {
    id: foundDriver?.id || "DRV-101",
    name: booking.driverName || foundDriver?.name || "Amit Kumar",
    phone: booking.driverPhone || foundDriver?.phone || "+91 94310 98765",
    rating: booking.driverRating || foundDriver?.rating || 4.9,
    trips: foundDriver?.tripsCompleted || 238,
    badge: foundDriver?.licenseNumber || "BR-COMM-2021-9874",
  };

  // Status Stepper Definition
  const statusSteps: { status: BookingStatus; label: string; desc: string }[] = [
    { status: "NEW", label: "Booking Placed", desc: "Order received" },
    { status: "CONFIRMED", label: "Confirmed", desc: "Vehicle allocated" },
    { status: "DRIVER_ASSIGNED", label: "Driver Assigned", desc: "Chauffeur on way" },
    { status: "ON_TRIP", label: "In Progress", desc: "Trip active" },
    { status: "COMPLETED", label: "Completed", desc: "Trip ended safely" },
  ];

  const getStepIndex = (current: BookingStatus) => {
    if (current === "CANCELLED") return -1;
    if (current === "DRIVER_ARRIVED") return 2;
    const idx = statusSteps.findIndex((s) => s.status === current);
    return idx >= 0 ? idx : 1;
  };

  const currentStepIdx = getStepIndex(booking.status);
  const otpCode = booking.id.replace(/\D/g, "").slice(-4) || "4829";

  const handleCancel = () => {
    cancelBooking(booking.id, cancelReason || "Customer requested cancellation via portal");
    setIsCancelModalOpen(false);
  };

  const handleCopyOtp = () => {
    navigator.clipboard.writeText(otpCode);
    setCopiedOtp(true);
    setTimeout(() => setCopiedOtp(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <CustomerNavbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <PageHeader
          title={`Booking ${booking.id}`}
          description={`${booking.tripType} Journey • ${booking.pickupDate} at ${booking.pickupTime}`}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "My Bookings", href: "/customer/bookings" },
            { label: booking.id },
          ]}
          actions={
            <div className="flex items-center gap-2">
              <Link href="/customer/bookings">
                <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
                  Back to List
                </Button>
              </Link>
              {booking.status !== "CANCELLED" && booking.status !== "COMPLETED" && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setIsCancelModalOpen(true)}
                  className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
                >
                  Cancel Booking
                </Button>
              )}
            </div>
          }
        />

        {/* 1. STATUS STEPPER TIMELINE */}
        <div className="mt-6 bg-white rounded-xl border border-slate-200 shadow-xs p-6">
          {booking.status === "CANCELLED" ? (
            <div className="flex items-center gap-3 p-3 bg-red-50 rounded-lg border border-red-200 text-red-700 text-xs">
              <XCircle className="w-5 h-5 shrink-0" />
              <div>
                <span className="font-bold">This booking has been cancelled</span>
                <p className="text-[11px] text-red-600 mt-0.5">
                  Reason: {booking.cancellationReason || "Cancelled by passenger"}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Live Dispatch Status
                </span>
                <StatusBadge status={booking.status} size="sm" />
              </div>

              {/* Stepper Progress Bar */}
              <div className="relative grid grid-cols-5 gap-2 pt-2">
                {statusSteps.map((step, idx) => {
                  const isDone = idx <= currentStepIdx;
                  const isCurrent = idx === currentStepIdx;

                  return (
                    <div key={step.status} className="flex flex-col items-center text-center space-y-1.5">
                      <div
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                          isCurrent
                            ? "bg-blue-600 text-white ring-4 ring-blue-100"
                            : isDone
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 text-slate-400 border border-slate-200"
                        }`}
                      >
                        {isDone && !isCurrent ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </div>
                      <div>
                        <span className={`text-[11px] font-bold block ${isCurrent ? "text-blue-700" : isDone ? "text-slate-900" : "text-slate-400"}`}>
                          {step.label}
                        </span>
                        <span className="text-[9px] text-slate-400 hidden sm:block">
                          {step.desc}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* 2. MAIN DETAILS GRID */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (8 cols): Route, Timeline & Security OTP */}
          <div className="lg:col-span-8 space-y-6">
            {/* Route & Timetable Card */}
            <Card className="border-slate-200 shadow-xs">
              <CardHeader className="border-b border-slate-100 pb-3 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-bold text-slate-900">Trip Itinerary & Details</CardTitle>
                <Badge variant="info" size="sm">{booking.tripType}</Badge>
              </CardHeader>
              <CardContent className="p-5 space-y-5">
                {/* Route points */}
                <div className="space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <div className="w-3.5 h-3.5 rounded-full bg-blue-600 mt-0.5 shrink-0"></div>
                    <div className="flex-1">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase block">Pickup Location</span>
                      <span className="text-sm font-bold text-slate-900">{booking.pickupLocation}</span>
                      <span className="text-[11px] text-slate-500 block mt-0.5">
                        Scheduled: {booking.pickupDate} at {booking.pickupTime}
                      </span>
                    </div>
                  </div>

                  <div className="border-l-2 border-dashed border-slate-200 ml-1.5 pl-5 py-1">
                    <div className="text-[11px] text-slate-500 bg-slate-50 px-2.5 py-1 rounded inline-block">
                      Estimated Distance: <strong className="text-slate-800">{booking.estimatedDistance || "28 km"}</strong> • Approx {booking.estimatedDuration || "45 mins"}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-3.5 h-3.5 rounded-full bg-emerald-600 mt-0.5 shrink-0"></div>
                    <div className="flex-1">
                      <span className="text-[10px] text-slate-400 font-semibold uppercase block">Destination</span>
                      <span className="text-sm font-bold text-slate-900">{booking.dropLocation}</span>
                    </div>
                  </div>
                </div>

                {/* OTP Security Verification Strip */}
                {booking.status !== "CANCELLED" && booking.status !== "COMPLETED" && (
                  <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <KeyRound className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-blue-950">Ride Start Security OTP</h4>
                        <p className="text-[11px] text-blue-700">Share this 4-digit code with your chauffeur upon vehicle boarding.</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-lg font-mono font-bold bg-white px-3 py-1 rounded border border-blue-300 text-blue-900 tracking-wider">
                        {otpCode}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyOtp}
                        className="text-[11px] font-semibold text-blue-700 hover:text-blue-900 px-2 py-1 bg-white rounded border border-blue-200"
                      >
                        {copiedOtp ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Chauffeur Card */}
            <Card className="border-slate-200 shadow-xs">
              <CardHeader className="border-b border-slate-100 pb-3">
                <CardTitle className="text-sm font-bold text-slate-900">Assigned Chauffeur</CardTitle>
              </CardHeader>
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-slate-200 shrink-0">
                      <ImageWithFallback
                        src={customerImages.driverAmit}
                        alt={assignedDriver.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-slate-900">{assignedDriver.name}</h4>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span>{assignedDriver.rating}</span>
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">Commercial Badge: {assignedDriver.badge}</p>
                      <p className="text-[11px] text-emerald-600 font-semibold">{assignedDriver.trips}+ verified trips completed with 100% safety record</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <a
                      href={`tel:${assignedDriver.phone}`}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold w-full sm:w-auto shadow-xs"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call Driver
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column (4 cols): Vehicle Card & Fare Summary */}
          <div className="lg:col-span-4 space-y-6">
            {/* Vehicle Card */}
            <Card className="border-slate-200 shadow-xs">
              <CardHeader className="border-b border-slate-100 pb-3">
                <CardTitle className="text-sm font-bold text-slate-900">Vehicle Allocated</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <div className="relative h-32 w-full rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                  <ImageWithFallback
                    src={customerImages.fleetSedan}
                    alt={booking.vehicleModel || "Toyota Etios"}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-slate-900/90 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    {booking.vehicleCategory}
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-900">{booking.vehicleModel || "Toyota Etios"}</span>
                    <span className="font-mono font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {booking.vehiclePlate || "BR01 AB 1234"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span>Clean Chilled AC</span>
                    <span>Commercial Yellow Plate</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fare & Billing Summary */}
            <Card className="border-slate-200 shadow-xs">
              <CardHeader className="border-b border-slate-100 pb-3">
                <CardTitle className="text-sm font-bold text-slate-900">Fare Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3 text-xs">
                <div className="space-y-2 text-slate-600">
                  <div className="flex justify-between">
                    <span>Base Vehicle Fare:</span>
                    <span className="font-medium text-slate-900">₹{booking.fare.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Driver & Fuel Allowance:</span>
                    <span className="font-medium text-emerald-600">Included</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tolls & Parking:</span>
                    <span className="font-medium text-slate-500">As per actuals</span>
                  </div>
                  <div className="pt-2 border-t border-slate-100 flex justify-between text-sm font-bold text-slate-900">
                    <span>Total Amount:</span>
                    <span className="text-blue-700">₹{booking.fare.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500">Payment Status:</span>
                  <Badge variant={booking.paymentStatus === "PAID" ? "success" : "warning"} size="sm">
                    {booking.paymentStatus}
                  </Badge>
                </div>

                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs font-semibold"
                    onClick={() => alert(`Official GST Receipt downloaded for booking #${booking.id}`)}
                    leftIcon={<Download className="w-3.5 h-3.5" />}
                  >
                    Download GST Receipt
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <CustomerFooter />

      {/* Cancellation Modal */}
      <Modal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        title="Cancel Ride"
        description="Are you sure you want to cancel this booking? Free cancellation applies up to 2 hours before scheduled pickup."
        size="sm"
      >
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Cancellation Reason
            </label>
            <select
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              className="w-full h-9 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 outline-hidden font-medium"
            >
              <option value="">Select a reason</option>
              <option value="Flight / Train rescheduled">Flight / Train rescheduled</option>
              <option value="Change of travel plans">Change of travel plans</option>
              <option value="Booked another cab">Booked another cab</option>
              <option value="Personal emergency">Personal emergency</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setIsCancelModalOpen(false)}>
              Keep Booking
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleCancel}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold"
            >
              Confirm Cancellation
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
