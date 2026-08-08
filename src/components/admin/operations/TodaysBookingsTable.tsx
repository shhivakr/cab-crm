"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useOperations } from "@/context/OperationsContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/Badge";
import {
  TableContainer,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { ArrowRight, Calendar, User, Car } from "lucide-react";

export function TodaysBookingsTable() {
  const { bookings } = useOperations();
  const router = useRouter();

  // Show today's recent bookings
  const displayBookings = bookings.slice(0, 8);

  return (
    <Card className="bg-white shadow-xs">
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base text-slate-900">Today's Bookings</CardTitle>
          <p className="text-xs text-slate-500 mt-0.5">
            Active and scheduled passenger reservations for today's shifts
          </p>
        </div>
        <Link href="/admin/bookings">
          <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
            View All
          </Button>
        </Link>
      </CardHeader>

      <CardContent className="p-0">
        {/* Desktop Table View */}
        <div className="hidden md:block">
          <TableContainer className="border-none shadow-none rounded-none">
            <Table>
              <TableHeader className="bg-slate-50/80">
                <TableRow>
                  <TableHead>Booking</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Pickup</TableHead>
                  <TableHead>Driver</TableHead>
                  <TableHead>Vehicle</TableHead>
                  <TableHead>Fare</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayBookings.map((b) => (
                  <TableRow
                    key={b.id}
                    onClick={() => router.push(`/admin/bookings/${b.id}`)}
                    className="cursor-pointer hover:bg-slate-50/80 transition-colors"
                  >
                    <TableCell className="font-mono font-bold text-xs text-slate-900">
                      {b.id}
                    </TableCell>
                    <TableCell className="text-xs">
                      <div className="font-semibold text-slate-900">{b.customerName}</div>
                      <div className="text-slate-500 font-mono text-[11px]">{b.customerPhone}</div>
                    </TableCell>
                    <TableCell className="text-xs font-medium text-slate-800">
                      {b.pickupLocation} → {b.dropLocation}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600 font-mono whitespace-nowrap">
                      {b.pickupTime}
                    </TableCell>
                    <TableCell className="text-xs font-medium text-slate-800">
                      {b.driverName || <span className="text-slate-400">—</span>}
                    </TableCell>
                    <TableCell className="text-xs font-mono text-slate-700">
                      {b.vehiclePlate || <span className="text-slate-400">—</span>}
                    </TableCell>
                    <TableCell className="text-xs font-bold text-slate-900 font-mono">
                      ₹{b.fare.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={b.status} size="sm" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>

        {/* Mobile Cards View */}
        <div className="divide-y divide-slate-100 md:hidden">
          {displayBookings.map((b) => (
            <Link
              key={b.id}
              href={`/admin/bookings/${b.id}`}
              className="block p-4 space-y-2 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-slate-900">{b.id}</span>
                <StatusBadge status={b.status} size="sm" />
              </div>
              <div className="text-xs space-y-1">
                <div className="font-semibold text-slate-900">{b.customerName}</div>
                <div className="text-slate-600 font-medium">
                  {b.pickupLocation} → {b.dropLocation}
                </div>
                <div className="text-slate-500 flex items-center justify-between pt-1">
                  <span>Pickup: {b.pickupTime}</span>
                  <span className="font-mono font-bold text-slate-900">
                    ₹{b.fare.toLocaleString("en-IN")}
                  </span>
                </div>
                {(b.driverName || b.vehiclePlate) && (
                  <div className="text-[11px] text-slate-600 font-mono pt-1 border-t border-slate-100 flex items-center justify-between">
                    <span>Chauffeur: {b.driverName}</span>
                    <span>Plate: {b.vehiclePlate}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
