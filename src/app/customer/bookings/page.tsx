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
  FileText,
  User,
  ShieldCheck,
  CalendarCheck,
  ChevronRight,
} from "lucide-react";
import { BookingStatus } from "@/data/mockData";

export default function CustomerBookingsPage() {
  const { currentCustomerId, getCustomer, bookings } = useOperations();
  const customer = getCustomer(currentCustomerId);

  const [activeTab, setActiveTab] = useState<"ALL" | "UPCOMING" | "COMPLETED" | "CANCELLED">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter bookings for this customer
  const customerBookings = bookings.filter((b) => {
    const matchesId = b.customerId === currentCustomerId;
    const matchesPhone = customer?.phone && b.customerPhone.includes(customer.phone.replace(/\D/g, "").slice(-10));
    const matchesName = customer?.name && b.customerName.toLowerCase() === customer.name.toLowerCase();
    return matchesId || matchesPhone || matchesName;
  });

  // Filter by tab & search
  const filteredBookings = customerBookings.filter((b) => {
    // Tab filter
    if (activeTab === "UPCOMING") {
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
      const matchDriver = b.driverName?.toLowerCase().includes(q);
      return matchId || matchPickup || matchDrop || matchType || matchDriver;
    }

    return true;
  });

  const upcomingCount = customerBookings.filter((b) => b.status !== "COMPLETED" && b.status !== "CANCELLED").length;
  const completedCount = customerBookings.filter((b) => b.status === "COMPLETED").length;
  const cancelledCount = customerBookings.filter((b) => b.status === "CANCELLED").length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <CustomerNavbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <PageHeader
          title="My Bookings"
          description="View and manage your previous and upcoming rides."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Customer Portal", href: "/customer" },
            { label: "My Bookings" },
          ]}
          actions={
            <Link href="/book">
              <Button variant="accent" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} className="font-bold shadow-xs">
                Book a Cab
              </Button>
            </Link>
          }
        />

        {/* Tab & Search Filter Bar */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center p-1 bg-white rounded-lg border border-slate-200 shadow-xs text-xs font-medium overflow-x-auto">
            <button
              onClick={() => setActiveTab("ALL")}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                activeTab === "ALL"
                  ? "bg-slate-900 text-white font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All Rides ({customerBookings.length})
            </button>
            <button
              onClick={() => setActiveTab("UPCOMING")}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                activeTab === "UPCOMING"
                  ? "bg-slate-900 text-white font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Upcoming ({upcomingCount})
            </button>
            <button
              onClick={() => setActiveTab("COMPLETED")}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                activeTab === "COMPLETED"
                  ? "bg-slate-900 text-white font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Completed ({completedCount})
            </button>
            <button
              onClick={() => setActiveTab("CANCELLED")}
              className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap ${
                activeTab === "CANCELLED"
                  ? "bg-slate-900 text-white font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Cancelled ({cancelledCount})
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[240px] sm:min-w-[280px]">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search booking or route..."
              className="w-full h-9 pl-9 pr-3 text-xs rounded-lg border border-slate-200 bg-white text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-hidden"
            />
          </div>
        </div>

        {/* Bookings List / Table */}
        <div className="mt-6">
          {filteredBookings.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 mx-auto flex items-center justify-center">
                <Car className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-900">No journeys match your filter</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                No bookings found under this category. Plan a new ride across Patna or outstation.
              </p>
              <div className="pt-2">
                <Link href="/book">
                  <Button variant="accent" size="sm">
                    Book a Cab Now
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <TableContainer>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Booking Ref</TableHead>
                        <TableHead>Travel Date</TableHead>
                        <TableHead>Route & Type</TableHead>
                        <TableHead>Vehicle & Chauffeur</TableHead>
                        <TableHead>Fare</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredBookings.map((b) => (
                        <TableRow key={b.id}>
                          <TableCell className="font-mono font-bold text-slate-900 text-xs">
                            {b.id}
                          </TableCell>
                          <TableCell className="text-xs">
                            <div className="font-medium text-slate-900">{b.pickupDate}</div>
                            <div className="text-[11px] text-slate-500">{b.pickupTime}</div>
                          </TableCell>
                          <TableCell className="text-xs max-w-xs">
                            <div className="font-medium text-slate-900 truncate">
                              {b.pickupLocation} → {b.dropLocation}
                            </div>
                            <div className="text-[11px] text-blue-600 font-semibold">{b.tripType} Service</div>
                          </TableCell>
                          <TableCell className="text-xs">
                            <div className="font-semibold text-slate-800">{b.vehicleCategory} ({b.vehicleModel || "Etios/Dzire"})</div>
                            <div className="text-[11px] text-slate-500">
                              Driver: {b.driverName || "Pending Dispatch"}
                            </div>
                          </TableCell>
                          <TableCell className="text-xs font-bold text-slate-900">
                            ₹{b.fare.toLocaleString("en-IN")}
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={b.status} size="sm" />
                          </TableCell>
                          <TableCell className="text-right">
                            <Link href={`/customer/bookings/${b.id}`}>
                              <Button variant="outline" size="sm" className="text-xs font-semibold">
                                View Trip
                              </Button>
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>

              {/* Mobile Cards View */}
              <div className="md:hidden space-y-3.5">
                {filteredBookings.map((b) => (
                  <div
                    key={b.id}
                    className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                      <div>
                        <span className="text-xs font-mono font-bold text-slate-900">{b.id}</span>
                        <span className="text-[11px] text-blue-600 font-semibold block">{b.tripType}</span>
                      </div>
                      <StatusBadge status={b.status} size="sm" />
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 text-[10px] block uppercase font-semibold">Pickup</span>
                          <span className="font-semibold text-slate-900">{b.pickupLocation}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-slate-400 text-[10px] block uppercase font-semibold">Drop</span>
                          <span className="font-semibold text-slate-900">{b.dropLocation}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-[11px] text-slate-600">
                      <div>
                        <span className="text-slate-400 block">Schedule:</span>
                        <span className="font-semibold text-slate-800">{b.pickupDate} {b.pickupTime}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Total Fare:</span>
                        <span className="font-bold text-slate-900 text-xs">₹{b.fare.toLocaleString("en-IN")}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link href={`/customer/bookings/${b.id}`} className="w-full">
                        <Button variant="primary" size="sm" className="w-full text-xs font-semibold justify-center">
                          View Trip Sheet
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <CustomerFooter />
    </div>
  );
}
