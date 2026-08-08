"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { ImageWithFallback } from "@/components/ui/ImageWithFallback";
import {
  Car,
  Calendar,
  Clock,
  MapPin,
  ArrowRight,
  User,
  Plus,
  ShieldCheck,
  Phone,
  Receipt,
  CheckCircle2,
  CalendarCheck,
  Building,
  HelpCircle,
  FileText,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { customerImages } from "@/data/customerContent";

export default function CustomerDashboardPage() {
  const { currentCustomerId, getCustomer, bookings } = useOperations();
  const [activeTab, setActiveTab] = useState<"overview" | "bookings" | "profile" | "support">("overview");

  const customer: Partial<import("@/data/mockData").Customer> & {
    id: string;
    name: string;
    phone: string;
    email: string;
    type: import("@/data/mockData").CustomerType;
    status: import("@/data/mockData").CustomerStatus;
    city: string;
    totalTrips: number;
    lifetimeSpend: string;
    companyName?: string;
    gstin?: string;
  } = getCustomer(currentCustomerId) || {
    id: "CUST-101",
    name: "Rahul Kumar",
    phone: "+91 98765 43210",
    email: "rahul.kumar@gmail.com",
    type: "retail",
    status: "ACTIVE",
    city: "Patna",
    totalTrips: 14,
    lifetimeSpend: "₹18,500",
    companyName: "Kumar Infotech Pvt Ltd",
    gstin: "10AAECP1234F1Z5",
  };

  // Filter bookings for this customer
  const myBookings = bookings.filter(
    (b) =>
      b.customerId === currentCustomerId ||
      (customer.phone && b.customerPhone.includes(customer.phone.replace(/\D/g, "").slice(-10)))
  );

  const activeBookings = myBookings.filter(
    (b) => b.status !== "COMPLETED" && b.status !== "CANCELLED"
  );
  const completedBookings = myBookings.filter((b) => b.status === "COMPLETED");

  // Pick the most relevant active trip for the Hero Card
  const activeTrip = activeBookings[0] || myBookings[0];

  const firstName = customer.name ? customer.name.split(" ")[0] : "Rahul";

  // Calculate dynamic greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <CustomerNavbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Customer Portal Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Passenger Account • {customer.id}
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {getGreeting()}, {firstName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Here's what's happening with your rides.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link href="/customer/profile">
              <Button variant="outline" size="sm" leftIcon={<User className="w-3.5 h-3.5" />} className="text-xs font-semibold">
                Edit Profile
              </Button>
            </Link>
            <Link href="/book">
              <Button variant="accent" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} className="text-xs font-bold shadow-xs">
                Book a New Ride
              </Button>
            </Link>
          </div>
        </div>

        {/* Dashboard Sub-navigation Tabs */}
        <div className="mt-6 flex items-center gap-1 border-b border-slate-200 overflow-x-auto pb-1 text-xs font-medium">
          {[
            { id: "overview", label: "Overview", icon: <Car className="w-3.5 h-3.5" />, href: "/customer" },
            { id: "bookings", label: "My Bookings", icon: <CalendarCheck className="w-3.5 h-3.5" />, href: "/customer/bookings" },
            { id: "profile", label: "Profile & Corporate Billing", icon: <User className="w-3.5 h-3.5" />, href: "/customer/profile" },
          ].map((tab) => (
            <Link
              key={tab.id}
              href={tab.href}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-t-md transition-colors whitespace-nowrap ${
                tab.id === "overview"
                  ? "border-b-2 border-blue-600 text-blue-600 font-bold bg-white"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </Link>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Left Content (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* 1. ACTIVE TRIP HERO CARD (Visual Focal Point) */}
            {activeTrip && (
              <div className="rounded-xl border border-blue-200 bg-white shadow-sm overflow-hidden">
                <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-blue-300 font-semibold">
                      {activeTrip.id}
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="text-xs text-slate-300 font-medium">
                      {activeTrip.tripType} Booking
                    </span>
                  </div>
                  <StatusBadge status={activeTrip.status} size="sm" />
                </div>

                <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  {/* Left Route & Schedule */}
                  <div className="md:col-span-7 space-y-4">
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-start gap-2.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-600 mt-1 shrink-0"></div>
                        <div>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase block">Pickup Location</span>
                          <span className="text-xs font-bold text-slate-900">{activeTrip.pickupLocation}</span>
                        </div>
                      </div>

                      <div className="border-l-2 border-dashed border-slate-200 ml-1 pl-4 py-0.5">
                        <span className="text-[10px] text-slate-400 font-semibold uppercase block">Destination</span>
                        <span className="text-xs font-bold text-slate-900">{activeTrip.dropLocation}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-slate-600 pt-1 border-t border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-semibold text-slate-900">{activeTrip.pickupDate}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-semibold text-slate-900">{activeTrip.pickupTime}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Assigned Vehicle & Chauffeur */}
                  <div className="md:col-span-5 bg-slate-50 rounded-lg p-3.5 border border-slate-200 flex flex-col justify-between space-y-3">
                    <div className="relative h-24 w-full rounded-md overflow-hidden bg-slate-200 border border-slate-200">
                      <ImageWithFallback
                        src={customerImages.fleetSedan}
                        alt="Assigned commercial vehicle"
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-900">{activeTrip.vehicleModel || "Toyota Etios"}</span>
                        <span className="text-[11px] font-mono font-bold text-slate-700 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                          {activeTrip.vehiclePlate || "BR01 AB 1234"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Driver: <strong className="text-slate-800 font-medium">{activeTrip.driverName || "Amit Kumar"}</strong>
                      </p>
                    </div>

                    <Link href={`/customer/bookings/${activeTrip.id}`} className="w-full">
                      <Button variant="primary" size="sm" className="w-full text-xs font-semibold justify-between">
                        <span>View Trip Sheet</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* 2. RECENT RIDES LIST */}
            <Card className="border-slate-200 shadow-xs">
              <CardHeader className="border-b border-slate-100 pb-3 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-base font-bold text-slate-900">Recent Rides</CardTitle>
                  <CardDescription className="text-xs text-slate-500">Your recent travel history with Patna Cabs</CardDescription>
                </div>
                <Link href="/customer/bookings">
                  <span className="text-xs font-semibold text-blue-600 hover:text-blue-700">
                    View All Trips →
                  </span>
                </Link>
              </CardHeader>

              <CardContent className="p-0 divide-y divide-slate-100">
                {myBookings.slice(0, 4).map((b) => (
                  <div
                    key={b.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                  >
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{b.pickupDate}</span>
                        <span className="text-slate-400">•</span>
                        <span className="font-mono text-slate-500">{b.id}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-600">{b.vehicleCategory}</span>
                      </div>
                      <div className="text-slate-700 font-medium flex items-center gap-1">
                        <span>{b.pickupLocation.split(",")[0]}</span>
                        <span className="text-slate-400">→</span>
                        <span>{b.dropLocation.split(",")[0]}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <span className="text-sm font-bold text-slate-900">
                        ₹{b.fare.toLocaleString("en-IN")}
                      </span>
                      <StatusBadge status={b.status} size="sm" />
                      <Link href={`/customer/bookings/${b.id}`}>
                        <Button variant="outline" size="sm" className="text-[11px] px-2.5 py-1">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* 3. SUBTLE PASSENGER METRICS */}
            <Card className="border-slate-200 shadow-xs">
              <CardHeader className="border-b border-slate-100 pb-3">
                <CardTitle className="text-sm font-bold text-slate-900">Ride Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-500 uppercase font-semibold block">Upcoming Trips</span>
                    <span className="text-xl font-bold text-slate-900">{activeBookings.length}</span>
                  </div>
                  <div className="w-9 h-9 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                    <CalendarCheck className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-500 uppercase font-semibold block">Completed Rides</span>
                    <span className="text-xl font-bold text-slate-900">{customer.totalTrips || completedBookings.length || 14}</span>
                  </div>
                  <div className="w-9 h-9 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="space-y-0.5">
                    <span className="text-[10px] text-slate-500 uppercase font-semibold block">Total Spent</span>
                    <span className="text-xl font-bold text-slate-900">{customer.lifetimeSpend || "₹18,500"}</span>
                  </div>
                  <div className="w-9 h-9 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                    <Receipt className="w-4 h-4" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Profile & GST Card */}
            <Card className="border-slate-200 shadow-xs">
              <CardHeader className="border-b border-slate-100 pb-3">
                <CardTitle className="text-sm font-bold text-slate-900">Passenger Details</CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-2.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <span className="font-semibold text-slate-800">{customer.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Email:</span>
                  <span className="font-semibold text-slate-800">{customer.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">City:</span>
                  <span className="font-semibold text-slate-800">{customer.city}</span>
                </div>
                {customer.companyName && (
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-[10px] text-slate-400 font-semibold uppercase block">Corporate Account</span>
                    <span className="font-semibold text-slate-900">{customer.companyName}</span>
                    <div className="text-[11px] text-slate-500 font-mono">GST: {customer.gstin || "10ABCDE1234F1Z9"}</div>
                  </div>
                )}
                <div className="pt-2">
                  <Link href="/customer/profile">
                    <Button variant="outline" size="sm" className="w-full text-xs font-semibold">
                      Manage Billing & Settings
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* 24/7 Dispatch Control Help Card */}
            <div className="rounded-xl bg-slate-900 text-white p-4 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  24/7 Dispatch Support
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Need immediate chauffeur coordination or route changes? Contact the central control desk.
              </p>
              <div className="pt-1">
                <a
                  href="tel:+919431012345"
                  className="inline-flex items-center justify-center gap-2 w-full py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" /> Call +91 94310 12345
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <CustomerFooter />
    </div>
  );
}
