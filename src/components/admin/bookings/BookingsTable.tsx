"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  TableContainer,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Booking, BookingStatus } from "@/data/mockData";
import {
  MoreHorizontal,
  Eye,
  Edit2,
  UserCheck,
  CheckCircle,
  XCircle,
  Play,
  MapPin,
  Clock,
  ArrowRight,
  Car,
  Check,
} from "lucide-react";

interface BookingsTableProps {
  bookings: Booking[];
  onOpenEdit: (booking: Booking) => void;
  onOpenAssignDriver: (booking: Booking) => void;
  onOpenStatusChange: (booking: Booking, status: BookingStatus) => void;
  onOpenCancel: (booking: Booking) => void;
}

export function BookingsTable({
  bookings,
  onOpenEdit,
  onOpenAssignDriver,
  onOpenStatusChange,
  onOpenCancel,
}: BookingsTableProps) {
  const router = useRouter();
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const toggleMenu = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setActiveMenuId(activeMenuId === id ? null : id);
  };

  const handleRowClick = (bookingId: string) => {
    router.push(`/admin/bookings/${bookingId}`);
  };

  return (
    <div className="relative">
      {/* Click outside backdrop for menu */}
      {activeMenuId && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => setActiveMenuId(null)}
        />
      )}

      {/* Desktop Table View */}
      <div className="hidden lg:block">
        <TableContainer>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Booking ID</TableHead>
                <TableHead className="w-[180px]">Customer</TableHead>
                <TableHead className="w-[110px]">Trip Type</TableHead>
                <TableHead className="min-w-[220px]">Route (Pickup → Drop)</TableHead>
                <TableHead className="w-[140px]">Date & Time</TableHead>
                <TableHead className="w-[150px]">Chauffeur</TableHead>
                <TableHead className="w-[130px]">Vehicle</TableHead>
                <TableHead className="w-[110px] text-right">Fare</TableHead>
                <TableHead className="w-[120px]">Status</TableHead>
                <TableHead className="w-[60px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => {
                const isMenuOpen = activeMenuId === booking.id;

                return (
                  <TableRow
                    key={booking.id}
                    onClick={() => handleRowClick(booking.id)}
                    className="cursor-pointer hover:bg-slate-50/90 transition-colors group"
                  >
                    {/* Booking ID */}
                    <TableCell className="font-mono font-bold text-xs text-slate-900">
                      <span className="group-hover:text-blue-600 transition-colors">
                        {booking.id}
                      </span>
                    </TableCell>

                    {/* Customer */}
                    <TableCell className="text-xs">
                      <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                        <span className="truncate">{booking.customerName}</span>
                        {booking.customerType === "corporate" && (
                          <span className="px-1 py-0.2 rounded bg-purple-50 text-purple-700 text-[10px] font-bold uppercase">
                            Corp
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {booking.customerPhone}
                      </div>
                    </TableCell>

                    {/* Trip Type */}
                    <TableCell>
                      <Badge
                        variant={
                          booking.tripType === "Airport"
                            ? "info"
                            : booking.tripType === "Corporate"
                            ? "purple"
                            : booking.tripType === "Outstation"
                            ? "warning"
                            : "neutral"
                        }
                        size="sm"
                      >
                        {booking.tripType}
                      </Badge>
                    </TableCell>

                    {/* Route */}
                    <TableCell className="text-xs text-slate-800">
                      <div className="flex items-center gap-1.5 font-medium">
                        <span className="truncate">{booking.pickupLocation}</span>
                        <ArrowRight className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{booking.dropLocation}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5 font-mono">
                        {booking.estimatedDistance} · {booking.estimatedDuration}
                      </div>
                    </TableCell>

                    {/* Date & Time */}
                    <TableCell className="text-xs">
                      <div className="font-medium text-slate-900">{booking.pickupDate}</div>
                      <div className="text-[11px] text-slate-500 font-mono">
                        {booking.pickupTime}
                      </div>
                    </TableCell>

                    {/* Driver */}
                    <TableCell className="text-xs">
                      {booking.driverName ? (
                        <div>
                          <div className="font-semibold text-slate-900">{booking.driverName}</div>
                          <div className="text-[11px] text-slate-500 font-mono">
                            {booking.driverPhone}
                          </div>
                        </div>
                      ) : (
                        <span className="text-amber-700 font-medium text-[11px] bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                          Unassigned
                        </span>
                      )}
                    </TableCell>

                    {/* Vehicle */}
                    <TableCell className="text-xs">
                      {booking.vehiclePlate ? (
                        <div>
                          <div className="font-mono font-semibold text-slate-800">
                            {booking.vehiclePlate}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {booking.vehicleModel || booking.vehicleCategory}
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 text-xs font-mono">—</span>
                      )}
                    </TableCell>

                    {/* Fare */}
                    <TableCell className="text-right text-xs">
                      <div className="font-mono font-bold text-slate-900">
                        ₹{booking.fare.toLocaleString("en-IN")}
                      </div>
                      <div
                        className={`text-[10px] font-bold ${
                          booking.paymentStatus === "PAID"
                            ? "text-emerald-600"
                            : booking.paymentStatus === "PARTIAL"
                            ? "text-amber-600"
                            : "text-slate-400"
                        }`}
                      >
                        {booking.paymentStatus}
                      </div>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <StatusBadge status={booking.status} size="sm" />
                    </TableCell>

                    {/* Context Actions Menu */}
                    <TableCell className="text-right relative" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={(e) => toggleMenu(e, booking.id)}
                        className="p-1.5 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>

                      {isMenuOpen && (
                        <div className="absolute right-2 top-10 w-48 bg-white rounded-lg shadow-lg border border-slate-200 py-1.5 z-20 text-left text-xs animate-in fade-in-50 zoom-in-95 duration-100">
                          <Link
                            href={`/admin/bookings/${booking.id}`}
                            className="flex items-center gap-2 px-3 py-1.5 text-slate-700 hover:bg-slate-50 hover:text-blue-600"
                            onClick={() => setActiveMenuId(null)}
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Operations Sheet</span>
                          </Link>

                          <button
                            onClick={() => {
                              setActiveMenuId(null);
                              onOpenEdit(booking);
                            }}
                            className="w-full flex items-center gap-2 px-3 py-1.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            <span>Edit Booking</span>
                          </button>

                          {booking.status !== "COMPLETED" && booking.status !== "CANCELLED" && (
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onOpenAssignDriver(booking);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-slate-700 hover:bg-slate-50 cursor-pointer"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              <span>{booking.driverId ? "Reassign Driver" : "Assign Driver"}</span>
                            </button>
                          )}

                          <div className="my-1 border-t border-slate-100" />

                          {/* Quick Lifecycle Status Actions */}
                          {booking.status === "NEW" && (
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onOpenStatusChange(booking, "CONFIRMED");
                              }}
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-emerald-700 hover:bg-emerald-50 cursor-pointer font-medium"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Confirm Booking</span>
                            </button>
                          )}

                          {booking.status === "DRIVER_ASSIGNED" && (
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onOpenStatusChange(booking, "DRIVER_ARRIVED");
                              }}
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-blue-700 hover:bg-blue-50 cursor-pointer font-medium"
                            >
                              <MapPin className="w-3.5 h-3.5" />
                              <span>Mark Driver Arrived</span>
                            </button>
                          )}

                          {booking.status === "DRIVER_ARRIVED" && (
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onOpenStatusChange(booking, "ON_TRIP");
                              }}
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-indigo-700 hover:bg-indigo-50 cursor-pointer font-medium"
                            >
                              <Play className="w-3.5 h-3.5" />
                              <span>Start Trip</span>
                            </button>
                          )}

                          {booking.status === "ON_TRIP" && (
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onOpenStatusChange(booking, "COMPLETED");
                              }}
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-emerald-700 hover:bg-emerald-50 cursor-pointer font-medium"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>Complete Trip</span>
                            </button>
                          )}

                          {booking.status !== "COMPLETED" && booking.status !== "CANCELLED" && (
                            <button
                              onClick={() => {
                                setActiveMenuId(null);
                                onOpenCancel(booking);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer font-medium"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              <span>Cancel Booking</span>
                            </button>
                          )}
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </div>

      {/* Mobile Card List View */}
      <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white lg:hidden">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            onClick={() => handleRowClick(booking.id)}
            className="p-4 space-y-2.5 cursor-pointer hover:bg-slate-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-xs text-slate-900">{booking.id}</span>
                <Badge variant="neutral" size="sm">{booking.tripType}</Badge>
              </div>
              <StatusBadge status={booking.status} size="sm" />
            </div>

            <div className="text-xs space-y-1">
              <div className="font-semibold text-slate-900">{booking.customerName}</div>
              <div className="text-slate-700 font-medium">
                {booking.pickupLocation} → {booking.dropLocation}
              </div>
              <div className="text-slate-500 flex items-center justify-between pt-1 font-mono text-[11px]">
                <span>{booking.pickupDate} · {booking.pickupTime}</span>
                <span className="font-bold text-slate-900 text-xs">
                  ₹{booking.fare.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-100">
              <span className="text-slate-500">
                Driver: <strong>{booking.driverName || "None"}</strong>
              </span>
              <Button
                variant="outline"
                size="sm"
                className="h-7 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRowClick(booking.id);
                }}
              >
                View Details
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
