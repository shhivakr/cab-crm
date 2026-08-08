"use client";

import React from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { Clock, MapPin, User, ArrowRight } from "lucide-react";

export function UpcomingTripsPanel() {
  const { getUpcomingTrips } = useOperations();
  const upcoming = getUpcomingTrips();

  return (
    <Card className="bg-white shadow-xs">
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base text-slate-900">Upcoming Trips</CardTitle>
          <p className="text-xs text-slate-500 mt-0.5">Next scheduled departures</p>
        </div>
        <Link href="/admin/calendar">
          <span className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1">
            Timeline <ArrowRight className="w-3 h-3" />
          </span>
        </Link>
      </CardHeader>

      <CardContent className="p-0 divide-y divide-slate-100">
        {upcoming.map((trip) => (
          <Link
            key={trip.id}
            href={`/admin/bookings/${trip.id}`}
            className="p-3.5 hover:bg-slate-50 transition-colors block space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-900">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{trip.pickupTime}</span>
              </div>
              <StatusBadge status={trip.status} size="sm" />
            </div>

            <div className="flex items-baseline justify-between text-xs">
              <span className="font-semibold text-slate-900">{trip.customerName}</span>
              <span className="text-slate-400 font-mono text-[11px]">{trip.id}</span>
            </div>

            <div className="text-xs text-slate-600 flex items-center justify-between">
              <span className="truncate max-w-[220px]">
                {trip.pickupLocation} → {trip.dropLocation}
              </span>
              <span className="font-medium text-slate-700 font-mono shrink-0 ml-2">
                {trip.driverName ? trip.driverName : <span className="text-amber-700">Unassigned</span>}
              </span>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
