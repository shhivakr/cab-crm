"use client";

import React from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import {
  Car,
  Calendar,
  Clock,
  MapPin,
  Navigation,
  FileText,
  User,
  Plus,
  ArrowRight,
  ShieldCheck,
  Phone,
  Receipt,
  CheckCircle2,
} from "lucide-react";

export default function CustomerDashboardPage() {
  const { currentCustomerId, getCustomer, getCustomerBookings, bookings } = useOperations();

  const customer = getCustomer(currentCustomerId) || {
    id: "CUST-101",
    name: "Rahul Kumar",
    phone: "+91 98765 43210",
    email: "rahul.kumar@gmail.com",
    type: "retail",
    status: "ACTIVE",
    city: "Patna",
    totalTrips: 14,
    lifetimeSpend: "₹18,500",
  };

  // Get all customer bookings (either by customerId or customerPhone)
  const myBookings = bookings.filter(
    (b) =>
      b.customerId === currentCustomerId ||
      (customer.phone && b.customerPhone.includes(customer.phone.replace(/\D/g, "").slice(-10)))
  );

  const activeBookings = myBookings.filter(
    (b) => b.status !== "COMPLETED" && b.status !== "CANCELLED"
  );
  const completedBookings = myBookings.filter((b) => b.status === "COMPLETED");

  const latestActiveBooking = activeBookings[0] || myBookings[0];

  const totalSpendAmount = myBookings
    .filter((b) => b.status === "COMPLETED")
    .reduce((sum, b) => sum + b.fare, 0);

  const firstName = customer.name.split(" ")[0] || "Passenger";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <CustomerNavbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title={`Welcome back, ${firstName}`}
          description="Manage your active cab reservations, view live chauffeur tracking, and download GST tax invoices."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Customer Portal" },
          ]}
          actions={
            <Link href="/book">
              <Button variant="accent" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
                Book New Ride
              </Button>
            </Link>
          }
        />

        {/* Customer KPIs */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                  Active Trips
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-0.5">
                  {activeBookings.length}
                </h3>
              </div>
              <div className="w-10 h-10 rounded bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                <Car className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                  Completed Rides
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-0.5">
                  {customer.totalTrips || completedBookings.length || 14}
                </h3>
              </div>
              <div className="w-10 h-10 rounded bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                  Total Spend
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-0.5">
                  {customer.lifetimeSpend || `₹${(totalSpendAmount || 18500).toLocaleString("en-IN")}`}
                </h3>
              </div>
              <div className="w-10 h-10 rounded bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
                <Receipt className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">
                  GST Invoices
                </p>
                <h3 className="text-2xl font-bold text-slate-900 mt-0.5">
                  {customer.totalTrips || 14}
                </h3>
              </div>
              <div className="w-10 h-10 rounded bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Upcoming Ride Card */}
        {latestActiveBooking && (
          <div className="mt-6">
            <Card className="border-blue-200 bg-blue-50/20 shadow-sm overflow-hidden">
              <CardHeader className="pb-3 border-b border-blue-100 flex flex-row items-center justify-between bg-white/50">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-blue-700 font-semibold uppercase">
                      {latestActiveBooking.status === "COMPLETED" ? "Most Recent Trip" : "Active Scheduled Journey"}
                    </span>
                    <StatusBadge status={latestActiveBooking.status} size="sm" />
                  </div>
                  <CardTitle className="text-base text-slate-900 mt-1">
                    {latestActiveBooking.tripType} Transfer • {latestActiveBooking.id}
                  </CardTitle>
                </div>
                <Link href={`/customer/bookings/${latestActiveBooking.id}`}>
                  <Button variant="primary" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                    View Operations Sheet
                  </Button>
                </Link>
              </CardHeader>
              <CardContent className="pt-4 pb-5 text-xs text-slate-700">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium">Pickup Location</span>
                    <span className="font-semibold text-slate-900 truncate block mt-0.5">
                      {latestActiveBooking.pickupLocation}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium">Drop Location</span>
                    <span className="font-semibold text-slate-900 truncate block mt-0.5">
                      {latestActiveBooking.dropLocation}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium">Assigned Chauffeur</span>
                    <span className="font-semibold text-slate-900 block mt-0.5">
                      {latestActiveBooking.driverName
                        ? `${latestActiveBooking.driverName} (${latestActiveBooking.vehiclePlate || "Cab"})`
                        : "Dispatch Assignment Pending"}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-400 block text-[11px] font-medium">Pickup Time & Fare</span>
                    <span className="font-semibold text-slate-900 block mt-0.5">
                      {latestActiveBooking.pickupDate} at {latestActiveBooking.pickupTime} •{" "}
                      <strong className="text-blue-700">₹{latestActiveBooking.fare.toLocaleString("en-IN")}</strong>
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quick Navigation Cards */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link href="/customer/bookings" className="block">
            <Card className="hover:border-slate-300 transition-colors p-5 flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-slate-900">All Booking History & Invoices</h4>
                <p className="text-xs text-slate-500">
                  Review upcoming journeys, historical trip receipts, and print GST tax sheets
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Card>
          </Link>

          <Link href="/customer/profile" className="block">
            <Card className="hover:border-slate-300 transition-colors p-5 flex items-center justify-between">
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-slate-900">Passenger & Billing Profile</h4>
                <p className="text-xs text-slate-500">
                  Manage passenger contact numbers, GSTIN billing credentials, and default address
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Card>
          </Link>
        </div>
      </main>

      <CustomerFooter />
    </div>
  );
}
