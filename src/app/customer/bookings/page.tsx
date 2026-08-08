"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge, Badge } from "@/components/ui/Badge";
import {
  TableContainer,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import {
  Car,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  Plus,
  Search,
  Filter,
  FileText,
  User,
  ShieldCheck,
} from "lucide-react";
import { BookingStatus } from "@/data/mockData";

export default function CustomerBookingsPage() {
  const { currentCustomerId, getCustomer, bookings } = useOperations();
  const customer = getCustomer(currentCustomerId);

  const [activeTab, setActiveTab] = useState<"ALL" | "ACTIVE" | "COMPLETED" | "CANCELLED">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter bookings for this customer
  const customerBookings = bookings.filter((b) => {
    const matchesId = b.customerId === currentCustomerId;
    const matchesPhone = customer?.phone && b.customerPhone.includes(customer.phone.replace(/\D/g, "").slice(-10));
    const matchesName = customer?.name && b.customerName.toLowerCase() === customer.name.toLowerCase();
    return matchesId || matchesPhone || matchesName;
  });

  // Filter by tab
  const filteredBookings = customerBookings.filter((b) => {
    // Tab filter
    if (activeTab === "ACTIVE") {
      if (b.status === "COMPLETED" || b.status === "CANCELLED") return false;
    } else if (activeTab === "COMPLETED") {
      if (b.status !== "COMPLETED") return false;
    } else if (activeTab === "CANCELLED") {
      if (b.status !== "CANCELLED") return false;
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchId = b.id.toLowerCase().includes(q);
      const matchPickup = b.pickupLocation.toLowerCase().includes(q);
      const matchDrop = b.dropLocation.toLowerCase().includes(q);
      const matchType = b.tripType.toLowerCase().includes(q);
      return matchId || matchPickup || matchDrop || matchType;
    }

    return true;
  });

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <CustomerNavbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title="My Bookings & Journey History"
          description="Track active cab dispatch status, view assigned chauffeur credentials, and print GST receipts."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Customer Portal", href: "/customer" },
            { label: "My Bookings" },
          ]}
          actions={
            <Link href="/book">
              <Button variant="accent" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
                Book New Ride
              </Button>
            </Link>
          }
        />

        {/* Tab & Search Filter Bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center p-1 bg-white rounded-lg border border-slate-200 shadow-sm text-xs font-medium">
            <button
              type="button"
              onClick={() => setActiveTab("ALL")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "ALL"
                  ? "bg-slate-900 text-white font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All Rides ({customerBookings.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("ACTIVE")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "ACTIVE"
                  ? "bg-slate-900 text-white font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Active / Upcoming (
              {
                customerBookings.filter(
                  (b) => b.status !== "COMPLETED" && b.status !== "CANCELLED"
                ).length
              }
              )
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("COMPLETED")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "COMPLETED"
                  ? "bg-slate-900 text-white font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Completed ({customerBookings.filter((b) => b.status === "COMPLETED").length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("CANCELLED")}
              className={`px-3 py-1.5 rounded-md transition-colors ${
                activeTab === "CANCELLED"
                  ? "bg-slate-900 text-white font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Cancelled ({customerBookings.filter((b) => b.status === "CANCELLED").length})
            </button>
          </div>

          {/* Search Box */}
          <div className="relative sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by ID, route, destination..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs placeholder:text-slate-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            />
          </div>
        </div>

        {/* Empty State */}
        {filteredBookings.length === 0 && (
          <Card className="mt-6 p-8 text-center border-slate-200">
            <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
              <Car className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900">No journeys found</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
              There are no rides matching your current filter selection.
            </p>
            <div className="mt-4">
              <Link href="/book">
                <Button variant="accent" size="sm">
                  Book a Cab Now
                </Button>
              </Link>
            </div>
          </Card>
        )}

        {/* Desktop Table View */}
        {filteredBookings.length > 0 && (
          <div className="mt-4 hidden md:block">
            <TableContainer>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Booking Reference</TableHead>
                    <TableHead>Service / Category</TableHead>
                    <TableHead>Route (Pickup → Drop)</TableHead>
                    <TableHead>Pickup Date & Time</TableHead>
                    <TableHead>Assigned Chauffeur</TableHead>
                    <TableHead>Fare Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBookings.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell className="font-mono font-semibold text-blue-700 text-xs">
                        <Link href={`/customer/bookings/${b.id}`} className="hover:underline">
                          {b.id}
                        </Link>
                      </TableCell>
                      <TableCell className="font-medium text-slate-800 text-xs">
                        {b.tripType} • {b.vehicleCategory}
                      </TableCell>
                      <TableCell className="text-xs max-w-xs">
                        <div className="text-slate-900 font-medium truncate">{b.pickupLocation}</div>
                        <div className="text-slate-500 truncate">→ {b.dropLocation}</div>
                      </TableCell>
                      <TableCell className="text-xs text-slate-600">
                        <div>{b.pickupDate}</div>
                        <div className="text-slate-400">{b.pickupTime}</div>
                      </TableCell>
                      <TableCell className="text-xs">
                        {b.driverName ? (
                          <div>
                            <span className="font-medium text-slate-900">{b.driverName}</span>
                            <div className="text-slate-400 font-mono text-[11px]">{b.vehiclePlate || "Assigned"}</div>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Pending Allocation</span>
                        )}
                      </TableCell>
                      <TableCell className="text-xs font-bold text-slate-900">
                        ₹{b.fare.toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={b.status} size="sm" />
                      </TableCell>
                      <TableCell className="text-right">
                        <Link href={`/customer/bookings/${b.id}`}>
                          <Button variant="outline" size="sm" className="h-7 text-xs">
                            View Details
                          </Button>
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        )}

        {/* Mobile Cards View */}
        {filteredBookings.length > 0 && (
          <div className="mt-4 space-y-3.5 md:hidden">
            {filteredBookings.map((b) => (
              <Card key={b.id} className="p-4 space-y-3 border-slate-200">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-xs text-blue-700">{b.id}</span>
                  <StatusBadge status={b.status} size="sm" />
                </div>

                <div className="text-xs space-y-1">
                  <div className="font-semibold text-slate-900">
                    {b.tripType} • {b.vehicleCategory}
                  </div>
                  <div className="text-slate-600 flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="truncate">{b.pickupLocation}</span>
                  </div>
                  <div className="text-slate-600 flex items-start gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="truncate">{b.dropLocation}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500">
                      {b.pickupDate} • {b.pickupTime}
                    </span>
                    <div className="font-bold text-slate-900 text-sm">
                      ₹{b.fare.toLocaleString("en-IN")}
                    </div>
                  </div>
                  <Link href={`/customer/bookings/${b.id}`}>
                    <Button variant="outline" size="sm">
                      Details
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <CustomerFooter />
    </div>
  );
}
