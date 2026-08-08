"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge, Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import {
  Car,
  Phone,
  MapPin,
  Navigation,
  Calendar,
  Clock,
  Printer,
  FileText,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Users,
  Luggage,
  Sparkles,
} from "lucide-react";
import { BookingStatus } from "@/data/mockData";

export default function CustomerBookingDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = (params?.id as string) || "";

  const { getBooking, cancelBooking } = useOperations();
  const booking = getBooking(id);

  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("Change of travel plans");
  const [cancelNotes, setCancelNotes] = useState("");
  const [isCancelling, setIsCancelling] = useState(false);

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <CustomerNavbar />
        <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-16 text-center">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">Booking Reference Not Found</h2>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
            We couldn't locate a journey with reference ID <span className="font-mono font-bold text-slate-700">{id}</span>.
          </p>
          <div className="mt-5">
            <Link href="/customer/bookings">
              <Button variant="primary" size="sm" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
                Return to My Bookings
              </Button>
            </Link>
          </div>
        </main>
        <CustomerFooter />
      </div>
    );
  }

  const isDriverAssigned = Boolean(booking.driverName);
  const canCancel =
    booking.status === "NEW" ||
    booking.status === "CONFIRMED" ||
    booking.status === "DRIVER_ASSIGNED";

  const handleConfirmCancellation = () => {
    setIsCancelling(true);
    cancelBooking(booking.id, cancelReason, cancelNotes);
    setIsCancelling(false);
    setIsCancelModalOpen(false);
  };

  // Status Stepper stages
  const steps = [
    { key: "NEW", label: "Booking Received", sub: "Registered" },
    { key: "DRIVER_ASSIGNED", label: "Chauffeur Assigned", sub: "Allocated" },
    { key: "DRIVER_ARRIVED", label: "Chauffeur Arrived", sub: "At Pickup" },
    { key: "ON_TRIP", label: "Trip In Progress", sub: "En Route" },
    { key: "COMPLETED", label: "Trip Completed", sub: "Reached" },
  ];

  const getStepStatus = (stepKey: string) => {
    if (booking.status === "CANCELLED") return "cancelled";

    const order: Record<BookingStatus, number> = {
      NEW: 1,
      CONFIRMED: 1.5,
      DRIVER_ASSIGNED: 2,
      DRIVER_ARRIVED: 3,
      ON_TRIP: 4,
      COMPLETED: 5,
      CANCELLED: 0,
    };

    const stepOrder: Record<string, number> = {
      NEW: 1,
      DRIVER_ASSIGNED: 2,
      DRIVER_ARRIVED: 3,
      ON_TRIP: 4,
      COMPLETED: 5,
    };

    const currentVal = order[booking.status] || 1;
    const targetVal = stepOrder[stepKey] || 1;

    if (currentVal > targetVal) return "completed";
    if (currentVal === targetVal || (stepKey === "DRIVER_ASSIGNED" && booking.status === "CONFIRMED"))
      return "current";
    return "pending";
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <CustomerNavbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title={`Trip Sheet: ${booking.id}`}
          description="Live journey status, assigned chauffeur credentials, and commercial GST tax invoice sheet."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "My Bookings", href: "/customer/bookings" },
            { label: booking.id },
          ]}
          badge={<StatusBadge status={booking.status} />}
          actions={
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.print()}
                leftIcon={<Printer className="w-3.5 h-3.5" />}
              >
                Print Receipt
              </Button>
              {canCancel && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => setIsCancelModalOpen(true)}
                  leftIcon={<XCircle className="w-3.5 h-3.5" />}
                >
                  Cancel Ride
                </Button>
              )}
              <Link href="/customer/bookings">
                <Button variant="secondary" size="sm" leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}>
                  Back
                </Button>
              </Link>
            </div>
          }
        />

        {/* Customer Status Stepper */}
        <div className="mt-6">
          <Card className="border-slate-200">
            <CardContent className="p-5">
              {booking.status === "CANCELLED" ? (
                <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-900">
                  <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm text-rose-950">Journey Cancelled</h4>
                    <p className="text-rose-800 mt-0.5">
                      This booking was cancelled. If an advance was collected, refund processing has been logged.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {steps.map((step, idx) => {
                      const state = getStepStatus(step.key);
                      return (
                        <div
                          key={step.key}
                          className={`p-3 rounded-lg border text-center transition-all ${
                            state === "completed"
                              ? "bg-emerald-50/50 border-emerald-200 text-emerald-950"
                              : state === "current"
                              ? "bg-blue-50 border-blue-500 ring-2 ring-blue-500/10 text-blue-950"
                              : "bg-slate-50 border-slate-200 text-slate-400"
                          }`}
                        >
                          <div className="flex items-center justify-center mb-1.5">
                            {state === "completed" ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : state === "current" ? (
                              <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">
                                {idx + 1}
                              </div>
                            ) : (
                              <div className="w-5 h-5 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-[10px] font-medium">
                                {idx + 1}
                              </div>
                            )}
                          </div>
                          <div className="text-xs font-bold truncate">{step.label}</div>
                          <div className="text-[10px] opacity-75">{step.sub}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Chauffeur Card */}
            <Card className="border-slate-200">
              <CardHeader className="pb-3 border-b border-slate-100">
                <CardTitle className="text-base font-bold">Assigned Chauffeur & Vehicle</CardTitle>
                <CardDescription className="text-xs">
                  Verified commercial driver allocated by central dispatch
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                {isDriverAssigned ? (
                  <>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-slate-50 border border-slate-200 gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-sm">
                          {booking.driverName ? booking.driverName.slice(0, 2).toUpperCase() : "RK"}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900">{booking.driverName}</h4>
                            <Badge variant="success" size="sm">
                              ★ {booking.driverRating || "4.9"} Verified
                            </Badge>
                          </div>
                          <p className="text-xs text-slate-500 font-mono mt-0.5">
                            Chauffeur Contact: {booking.driverPhone || "+91 98765 43210"}
                          </p>
                        </div>
                      </div>
                      <a
                        href={`tel:${booking.driverPhone || "+919876543210"}`}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" /> Call Chauffeur
                      </a>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div className="p-3 rounded border border-slate-100 bg-white">
                        <span className="text-slate-400 block text-[11px]">Vehicle Model</span>
                        <span className="font-semibold text-slate-900">
                          {booking.vehicleModel || `${booking.vehicleCategory} Class`}
                        </span>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-white">
                        <span className="text-slate-400 block text-[11px]">Registration No</span>
                        <span className="font-bold text-slate-900 font-mono">
                          {booking.vehiclePlate || "BR 01 AB 1234"}
                        </span>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-white">
                        <span className="text-slate-400 block text-[11px]">Category</span>
                        <span className="font-semibold text-slate-900">{booking.vehicleCategory}</span>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-white">
                        <span className="text-slate-400 block text-[11px]">Commercial Permit</span>
                        <span className="font-semibold text-emerald-700">All India Valid</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="p-4 rounded-lg bg-blue-50/50 border border-blue-200 flex items-start gap-3 text-xs text-blue-900">
                    <Car className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs">Central Dispatch Allocation In Progress</h4>
                      <p className="text-slate-600 mt-0.5">
                        Our Patna operations desk is assigning the nearest certified chauffeur. You will receive an SMS alert with driver details and real-time cab coordinates before pickup.
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Route & Itinerary */}
            <Card className="border-slate-200">
              <CardHeader className="pb-3 border-b border-slate-100">
                <CardTitle className="text-base font-bold">Trip Route & Specifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4 text-xs">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block text-sm">Pickup Point</span>
                      <span className="text-slate-600">{booking.pickupLocation}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Navigation className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block text-sm">Drop Location</span>
                      <span className="text-slate-600">{booking.dropLocation}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-slate-600">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Pickup Schedule</span>
                    <span className="font-medium text-slate-900">
                      {booking.pickupDate} at {booking.pickupTime}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Estimated Distance</span>
                    <span className="font-medium text-slate-900">{booking.estimatedDistance || "12.5 km"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Passengers</span>
                    <span className="font-medium text-slate-900">{booking.passengers} Pax</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Booking Source</span>
                    <span className="font-medium text-slate-900">{booking.source}</span>
                  </div>
                </div>

                {booking.specialInstructions && (
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-slate-400 block text-[11px]">Special Instructions</span>
                    <span className="text-slate-700 italic">{booking.specialInstructions}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Billing & Voucher Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-slate-100">
                <CardTitle className="text-base font-bold">GST Invoice Summary</CardTitle>
                <CardDescription className="text-xs">
                  Tax Invoice # INV-{booking.id.replace("PAT-", "")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-4 text-xs">
                <div className="space-y-2 pb-3 border-b border-slate-100 text-slate-600">
                  <div className="flex justify-between">
                    <span>Base City / Transit Fare</span>
                    <span>₹{Math.round(booking.fare * 0.85).toLocaleString("en-IN")}.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Toll & Commercial Surcharge</span>
                    <span>₹{Math.round(booking.fare * 0.1).toLocaleString("en-IN")}.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CGST (2.5%)</span>
                    <span>₹{Math.round(booking.fare * 0.025).toLocaleString("en-IN")}.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>SGST (2.5%)</span>
                    <span>₹{Math.round(booking.fare * 0.025).toLocaleString("en-IN")}.00</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-100">
                    <span>Total Billable Fare</span>
                    <span className="text-blue-700">₹{booking.fare.toLocaleString("en-IN")}.00</span>
                  </div>
                </div>

                <div className="space-y-1.5 pt-1 text-slate-600">
                  <div className="flex items-center justify-between">
                    <span>Payment Mode:</span>
                    <span className="font-semibold text-slate-900">{booking.paymentMethod}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Payment Status:</span>
                    <Badge
                      variant={booking.paymentStatus === "PAID" ? "success" : "neutral"}
                      size="sm"
                    >
                      {booking.paymentStatus}
                    </Badge>
                  </div>
                </div>

                <div className="pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => window.print()}
                    leftIcon={<FileText className="w-3.5 h-3.5" />}
                  >
                    Download GST Tax Invoice
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Cancellation Modal */}
        <Modal
          isOpen={isCancelModalOpen}
          onClose={() => setIsCancelModalOpen(false)}
          title={`Cancel Booking ${booking.id}`}
        >
          <div className="space-y-4 text-xs">
            <p className="text-slate-600">
              Are you sure you want to cancel this booking? This will immediately release the vehicle and driver back to the central fleet.
            </p>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Select Cancellation Reason *</label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-3 py-2 text-xs font-medium text-slate-900 focus:ring-1 focus:ring-blue-500"
              >
                <option value="Change of travel plans">Change of travel plans</option>
                <option value="Flight / Train rescheduled or cancelled">Flight / Train rescheduled or cancelled</option>
                <option value="Booked alternate transport">Booked alternate transport</option>
                <option value="Incorrect pickup time / address">Incorrect pickup time / address</option>
                <option value="Other reasons">Other reasons</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Additional Notes (Optional)</label>
              <textarea
                value={cancelNotes}
                onChange={(e) => setCancelNotes(e.target.value)}
                rows={2}
                placeholder="Provide any additional feedback..."
                className="w-full bg-white border border-slate-300 rounded p-2 text-xs focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsCancelModalOpen(false)}
                disabled={isCancelling}
              >
                Keep Booking
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleConfirmCancellation}
                disabled={isCancelling}
              >
                {isCancelling ? "Cancelling..." : "Confirm Cancellation"}
              </Button>
            </div>
          </div>
        </Modal>
      </main>

      <CustomerFooter />
    </div>
  );
}
