"use client";

import React from "react";
import { useOperations } from "@/context/OperationsContext";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  CalendarCheck,
  IndianRupee,
  Route,
  AlertCircle,
  Car,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function KpiGrid() {
  const { stats } = useOperations();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
      {/* Card A: Today's Bookings */}
      <Card className="p-3.5 space-y-2 bg-white">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Today's Bookings
          </span>
          <CalendarCheck className="w-4 h-4 text-slate-600 shrink-0" />
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-slate-900 tracking-tight font-mono">
            {stats.todaysBookings}
          </span>
        </div>
        <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1 pt-1 border-t border-slate-100">
          <span>+12% vs yesterday</span>
        </div>
      </Card>

      {/* Card B: Today's Revenue */}
      <Card className="p-3.5 space-y-2 bg-white">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Today's Revenue
          </span>
          <IndianRupee className="w-4 h-4 text-slate-600 shrink-0" />
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-slate-900 tracking-tight font-mono">
            ₹{stats.todaysRevenue.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1 pt-1 border-t border-slate-100">
          <span>+8.4% vs yesterday</span>
        </div>
      </Card>

      {/* Card C: Active Trips */}
      <Card className="p-3.5 space-y-2 bg-white">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Active Trips
          </span>
          <Route className="w-4 h-4 text-blue-600 shrink-0" />
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-slate-900 tracking-tight font-mono">
            {stats.activeTrips}
          </span>
        </div>
        <div className="text-[11px] text-slate-500 flex items-center gap-1 pt-1 border-t border-slate-100">
          <span>4 drivers currently on route</span>
        </div>
      </Card>

      {/* Card D: Unassigned Bookings (Action Required Highlight) */}
      <Card
        className={cn(
          "p-3.5 space-y-2 transition-colors",
          stats.unassignedBookings > 0
            ? "border-amber-300 bg-amber-50/30"
            : "bg-white border-slate-200"
        )}
      >
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "text-[11px] font-semibold uppercase tracking-wider",
              stats.unassignedBookings > 0 ? "text-amber-800" : "text-slate-500"
            )}
          >
            Unassigned
          </span>
          <AlertCircle
            className={cn(
              "w-4 h-4 shrink-0",
              stats.unassignedBookings > 0 ? "text-amber-600" : "text-slate-400"
            )}
          />
        </div>
        <div className="flex items-baseline justify-between">
          <span
            className={cn(
              "text-2xl font-bold tracking-tight font-mono",
              stats.unassignedBookings > 0 ? "text-amber-950" : "text-slate-900"
            )}
          >
            {stats.unassignedBookings}
          </span>
          {stats.unassignedBookings > 0 && (
            <Badge variant="warning" size="sm">
              Action Required
            </Badge>
          )}
        </div>
        <div
          className={cn(
            "text-[11px] pt-1 border-t",
            stats.unassignedBookings > 0
              ? "text-amber-800 border-amber-200/60"
              : "text-slate-500 border-slate-100"
          )}
        >
          <span>Require dispatch attention</span>
        </div>
      </Card>

      {/* Card E: Available Vehicles */}
      <Card className="p-3.5 space-y-2 bg-white">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Available Vehicles
          </span>
          <Car className="w-4 h-4 text-emerald-600 shrink-0" />
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-slate-900 tracking-tight font-mono">
            {stats.availableVehicles} / {stats.totalVehicles}
          </span>
        </div>
        <div className="text-[11px] text-slate-500 flex items-center gap-1 pt-1 border-t border-slate-100">
          <span>{stats.totalVehicles - stats.availableVehicles} currently assigned</span>
        </div>
      </Card>

      {/* Card F: Pending Payments */}
      <Card className="p-3.5 space-y-2 bg-white">
        <div className="flex items-center justify-between text-slate-500">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Pending Payments
          </span>
          <CreditCard className="w-4 h-4 text-slate-600 shrink-0" />
        </div>
        <div className="flex items-baseline justify-between">
          <span className="text-2xl font-bold text-slate-900 tracking-tight font-mono">
            ₹{stats.pendingPayments.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="text-[11px] text-slate-500 flex items-center gap-1 pt-1 border-t border-slate-100">
          <span>7 outstanding bookings</span>
        </div>
      </Card>
    </div>
  );
}
