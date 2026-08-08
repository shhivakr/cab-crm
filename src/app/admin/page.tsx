"use client";

import React from "react";
import { OperationsHeader } from "@/components/admin/operations/OperationsHeader";
import { KpiGrid } from "@/components/admin/operations/KpiGrid";
import { DispatchAttentionSection } from "@/components/admin/operations/DispatchAttentionSection";
import { TodaysBookingsTable } from "@/components/admin/operations/TodaysBookingsTable";
import { UpcomingTripsPanel } from "@/components/admin/operations/UpcomingTripsPanel";
import { FleetAvailabilityCard } from "@/components/admin/operations/FleetAvailabilityCard";
import { DriverAvailabilityCard } from "@/components/admin/operations/DriverAvailabilityCard";
import { RevenueOverviewChart } from "@/components/admin/operations/RevenueOverviewChart";
import { BookingStatusBreakdown } from "@/components/admin/operations/BookingStatusBreakdown";
import { QuickActionsCard } from "@/components/admin/operations/QuickActionsCard";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      {/* 1. Header with Date & Refresh Control */}
      <OperationsHeader />

      {/* 2. Compact 6-Card KPI Grid */}
      <KpiGrid />

      {/* 3. Dispatch Attention (Unassigned Bookings Queue & Assign Modal) */}
      <DispatchAttentionSection />

      {/* 4. Operational Tables, Analytics & Fleet Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Column (8 Cols on Desktop) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Primary Today's Bookings Table */}
          <TodaysBookingsTable />

          {/* Revenue Overview Business Chart */}
          <RevenueOverviewChart />
        </div>

        {/* Secondary Column (4 Cols on Desktop) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Upcoming Next Trips */}
          <UpcomingTripsPanel />

          {/* Fleet Availability */}
          <FleetAvailabilityCard />

          {/* Driver Availability */}
          <DriverAvailabilityCard />

          {/* Booking Status Distribution */}
          <BookingStatusBreakdown />
        </div>
      </div>

      {/* 5. Dispatcher Quick Actions */}
      <QuickActionsCard />
    </div>
  );
}
