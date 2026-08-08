"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import {
  User,
  Phone,
  Mail,
  FileText,
  CreditCard,
  Banknote,
  QrCode,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Navigation,
  Calendar,
  Clock,
  Car,
  Building,
  AlertCircle,
} from "lucide-react";
import { PaymentMethod, TripType, VehicleCategory } from "@/data/mockData";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { createBooking, currentCustomerId, getCustomer } = useOperations();

  const loggedInCustomer = getCustomer(currentCustomerId);

  // URL parameters with sensible fallbacks
  const tripType = (searchParams.get("tripType") as TripType) || "Airport";
  const pickup = searchParams.get("pickup") || "Boring Road Chauraha, Patna";
  const drop = searchParams.get("drop") || "Jay Prakash Narayan Airport (PAT)";
  const pickupDate = searchParams.get("date") || "2026-08-08";
  const pickupTime = searchParams.get("time") || "16:30";
  const vehicle = (searchParams.get("vehicle") as VehicleCategory) || "Sedan";
  const fare = Number(searchParams.get("fare")) || 650;
  const passengers = Number(searchParams.get("passengers")) || 2;

  // Form State
  const [customerName, setCustomerName] = useState(loggedInCustomer?.name || "Rahul Kumar");
  const [customerPhone, setCustomerPhone] = useState(loggedInCustomer?.phone || "+91 98765 43210");
  const [customerEmail, setCustomerEmail] = useState(loggedInCustomer?.email || "rahul.kumar@gmail.com");
  const [customerType, setCustomerType] = useState<"retail" | "corporate">(
    tripType === "Corporate" ? "corporate" : "retail"
  );
  const [companyName, setCompanyName] = useState(loggedInCustomer?.companyName || "");
  const [gstin, setGstin] = useState(loggedInCustomer?.gstin || "");
  const [flightPnr, setFlightPnr] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Cash");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!customerName.trim()) {
      newErrors.customerName = "Full name is required";
    }
    const cleanPhone = customerPhone.replace(/\D/g, "");
    if (!customerPhone.trim() || cleanPhone.length < 10) {
      newErrors.customerPhone = "Valid 10-digit mobile number is required";
    }
    if (customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      newErrors.customerEmail = "Enter a valid email address";
    }
    if (pickup.trim().toLowerCase() === drop.trim().toLowerCase()) {
      newErrors.route = "Pickup and drop locations cannot be identical";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const fullInstructions = [
      specialInstructions.trim(),
      flightPnr.trim() ? `Flight/Train: ${flightPnr.trim()}` : "",
      customerType === "corporate" && companyName ? `Corporate Bill: ${companyName} (${gstin || "No GSTIN"})` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    const newBooking = createBooking({
      customerId: loggedInCustomer?.id || "CUST-101",
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerEmail: customerEmail.trim(),
      customerType,
      pickupLocation: pickup,
      dropLocation: drop,
      pickupDate,
      pickupTime,
      tripType,
      vehicleCategory: vehicle,
      passengers,
      fare,
      advance: 0,
      paymentMethod,
      source: "Customer Portal",
      specialInstructions: fullInstructions,
    });

    // Navigate to confirmation receipt
    router.push(`/booking/success?id=${newBooking.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <CustomerNavbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title="Passenger Details & Final Checkout"
          description="Enter passenger contact details and preferred payment mode to confirm booking."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Book a Ride", href: "/book" },
            { label: "Passenger Checkout" },
          ]}
          badge={<Badge variant="info">Step 2 of 2</Badge>}
        />

        <form onSubmit={handleConfirmBooking} className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Passenger Details Form */}
          <div className="lg:col-span-8 space-y-6">
            {/* Primary Passenger Card */}
            <Card className="border-slate-200">
              <CardHeader className="pb-3 border-b border-slate-100">
                <CardTitle className="text-base font-bold">Primary Passenger Information</CardTitle>
                <CardDescription className="text-xs">
                  Chauffeur contact details and OTP will be sent via SMS to this mobile number
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                {errors.route && (
                  <div className="p-3 rounded bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>{errors.route}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Input
                      label="Full Name *"
                      placeholder="e.g. Rahul Kumar"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      error={errors.customerName}
                      leftIcon={<User className="w-4 h-4 text-slate-400" />}
                    />
                  </div>

                  <div>
                    <Input
                      label="Mobile Number (for SMS & Driver Call) *"
                      placeholder="e.g. +91 98765 43210"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      error={errors.customerPhone}
                      leftIcon={<Phone className="w-4 h-4 text-slate-400" />}
                    />
                  </div>

                  <div>
                    <Input
                      label="Email Address (for GST Tax Invoice)"
                      placeholder="e.g. rahul.kumar@gmail.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      error={errors.customerEmail}
                      type="email"
                      leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
                    />
                  </div>

                  <div>
                    <Input
                      label="Flight Number / Train PNR (Optional)"
                      placeholder="e.g. 6E-2412 (Indigo PAT)"
                      value={flightPnr}
                      onChange={(e) => setFlightPnr(e.target.value)}
                      leftIcon={<FileText className="w-4 h-4 text-slate-400" />}
                    />
                  </div>
                </div>

                {/* Corporate / GST Billing Toggle */}
                <div className="pt-2 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={customerType === "corporate"}
                        onChange={(e) => setCustomerType(e.target.checked ? "corporate" : "retail")}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span>This is a Corporate / Business Trip (Need GST Invoice)</span>
                    </label>
                    {customerType === "corporate" && (
                      <Badge variant="purple" size="sm">B2B GST Claim</Badge>
                    )}
                  </div>

                  {customerType === "corporate" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                      <Input
                        label="Company Name"
                        placeholder="e.g. Kumar Tech Solutions Pvt Ltd"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        leftIcon={<Building className="w-4 h-4 text-slate-400" />}
                      />
                      <Input
                        label="GSTIN Number (Optional)"
                        placeholder="e.g. 10ABCDE1234F1Z9"
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value)}
                      />
                    </div>
                  )}
                </div>

                <div className="pt-1">
                  <Input
                    label="Special Instructions for Chauffeur"
                    placeholder="e.g. Senior citizen travelling / Luggage assistance needed"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="border-slate-200">
              <CardHeader className="pb-3 border-b border-slate-100">
                <CardTitle className="text-base font-bold">Select Payment Preference</CardTitle>
                <CardDescription className="text-xs">
                  Pay directly to driver upon destination arrival or corporate account credit
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                {/* Cash */}
                <label
                  onClick={() => setPaymentMethod("Cash")}
                  className={`flex items-center justify-between p-3.5 rounded-lg border-2 cursor-pointer transition-colors ${
                    paymentMethod === "Cash"
                      ? "border-blue-600 bg-blue-50/20"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "Cash"}
                      onChange={() => setPaymentMethod("Cash")}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <Banknote className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-semibold text-slate-900">Pay to Driver (Cash / UPI QR)</span>
                      </div>
                      <p className="text-xs text-slate-500">
                        Pay in cash or scan chauffeur's BharatPe/PhonePe QR code upon reaching destination
                      </p>
                    </div>
                  </div>
                  <Badge variant="success" size="sm">Recommended</Badge>
                </label>

                {/* UPI Direct */}
                <label
                  onClick={() => setPaymentMethod("UPI")}
                  className={`flex items-center justify-between p-3.5 rounded-lg border-2 cursor-pointer transition-colors ${
                    paymentMethod === "UPI"
                      ? "border-blue-600 bg-blue-50/20"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "UPI"}
                      onChange={() => setPaymentMethod("UPI")}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <QrCode className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-semibold text-slate-900">UPI Instant Settlement</span>
                      </div>
                      <p className="text-xs text-slate-500">Google Pay, PhonePe, Paytm or any BHIM UPI app</p>
                    </div>
                  </div>
                </label>

                {/* Corporate / Card */}
                <label
                  onClick={() => setPaymentMethod("Corporate Credit")}
                  className={`flex items-center justify-between p-3.5 rounded-lg border-2 cursor-pointer transition-colors ${
                    paymentMethod === "Corporate Credit"
                      ? "border-blue-600 bg-blue-50/20"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "Corporate Credit"}
                      onChange={() => setPaymentMethod("Corporate Credit")}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-purple-600" />
                        <span className="text-sm font-semibold text-slate-900">Corporate Account / Billed Ledger</span>
                      </div>
                      <p className="text-xs text-slate-500">Billed to registered corporate master account (Invoice on 30-day term)</p>
                    </div>
                  </div>
                </label>
              </CardContent>
            </Card>
          </div>

          {/* Itinerary & Confirmation Sticky Box */}
          <div className="lg:col-span-4 space-y-4">
            <Card className="sticky top-20 border-slate-200 shadow-sm">
              <CardHeader className="pb-3 border-b border-slate-100">
                <CardTitle className="text-base font-bold">Booking Itinerary</CardTitle>
                <CardDescription className="text-xs">Trip reservation summary</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-4 text-xs">
                <div className="space-y-2.5 pb-3 border-b border-slate-100">
                  <div className="flex items-start gap-2 text-slate-600">
                    <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Pickup Location</span>
                      <span className="text-slate-600">{pickup}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-slate-600">
                    <Navigation className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-slate-900 block">Drop Location</span>
                      <span className="text-slate-600">{drop}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-slate-600 pt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" /> {pickupDate}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" /> {pickupTime}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-700 font-medium pt-1">
                    <Car className="w-3.5 h-3.5 text-slate-500" />
                    <span>
                      {vehicle} Class ({passengers} {passengers === 1 ? "Pax" : "Passengers"})
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Trip Category</span>
                    <span className="font-semibold text-slate-900">{tripType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Mode</span>
                    <span className="font-semibold text-slate-900">{paymentMethod}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-900 pt-2 border-t border-slate-100">
                    <span>Total Guaranteed Fare</span>
                    <span className="text-base text-blue-700">₹{fare.toLocaleString("en-IN")}.00</span>
                  </div>
                </div>

                <div className="pt-3 space-y-2">
                  <Button
                    type="submit"
                    variant="accent"
                    className="w-full"
                    size="md"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Confirming..." : "Confirm & Reserve Cab"}
                  </Button>

                  <Link href="/book" className="block">
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      size="sm"
                      leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                    >
                      Back to Modify Vehicle
                    </Button>
                  </Link>
                </div>

                <div className="pt-2 flex items-start gap-2 text-[11px] text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Instant confirmation. No cancellation charge if cancelled 1 hr prior.</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </form>
      </main>

      <CustomerFooter />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
