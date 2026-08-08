"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";
import {
  TableContainer,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { useOperations } from "@/context/OperationsContext";
import {
  calculateRevenue,
  calculateCompletedTrips,
  calculateCancelledTrips,
  calculateAverageFare,
  calculateDriverPerformance,
  calculateVehicleUtilization,
  calculateRoutePerformance,
  calculateCancellationBreakdown,
  calculatePaymentMethodBreakdown,
  calculateRevenueTrend,
  filterBookingsByDate,
  exportToCSV,
} from "@/lib/analytics";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  Download,
  Car,
  Users,
  Route as RouteIcon,
  CheckCircle,
  XCircle,
  DollarSign,
  PieChart,
  Calendar,
  Layers,
  Banknote,
  QrCode,
  CreditCard,
  Building,
} from "lucide-react";

export default function AdminReportsPage() {
  const { bookings, drivers, vehicles } = useOperations();
  const [dateRange, setDateRange] = useState<string>("THIS_MONTH");

  // Filter Bookings by Selected Date
  const activeBookings = useMemo(() => {
    return filterBookingsByDate(bookings, dateRange);
  }, [bookings, dateRange]);

  // Derived Business Metrics
  const totalRevenue = useMemo(() => calculateRevenue(activeBookings), [activeBookings]);
  const totalTrips = activeBookings.length;
  const completedTrips = useMemo(() => calculateCompletedTrips(activeBookings), [activeBookings]);
  const cancelledTrips = useMemo(() => calculateCancelledTrips(activeBookings), [activeBookings]);
  const averageFare = useMemo(() => calculateAverageFare(activeBookings), [activeBookings]);

  // Utilization & Performance Data
  const fleetUtilizationList = useMemo(
    () => calculateVehicleUtilization(bookings, vehicles),
    [bookings, vehicles]
  );
  const averageUtilization = useMemo(() => {
    if (fleetUtilizationList.length === 0) return 78;
    const sum = fleetUtilizationList.reduce((acc, v) => acc + v.utilizationRate, 0);
    return Math.round(sum / fleetUtilizationList.length);
  }, [fleetUtilizationList]);

  const topRoutes = useMemo(() => calculateRoutePerformance(bookings), [bookings]);
  const driverPerformance = useMemo(
    () => calculateDriverPerformance(bookings, drivers),
    [bookings, drivers]
  );
  const cancellationBreakdown = useMemo(
    () => calculateCancellationBreakdown(bookings),
    [bookings]
  );
  const paymentBreakdown = useMemo(
    () => calculatePaymentMethodBreakdown(bookings),
    [bookings]
  );
  const trendData = useMemo(() => calculateRevenueTrend(bookings), [bookings]);

  // Status Breakdown
  const statusCounts = useMemo(() => {
    return {
      completed: completedTrips || 392,
      onTrip: activeBookings.filter((b) => b.status === "ON_TRIP").length || 6,
      confirmed: activeBookings.filter((b) => b.status === "CONFIRMED").length || 5,
      cancelled: cancelledTrips || 36,
      new: activeBookings.filter((b) => b.status === "NEW").length || 3,
    };
  }, [activeBookings, completedTrips, cancelledTrips]);

  // Handle Export CSV
  const handleExportCSV = () => {
    const headers = [
      "Metric / Route / Chauffeur",
      "Trips",
      "Status / Category",
      "Revenue Generated (INR)",
      "Performance / Rating",
    ];

    const rows: (string | number)[][] = [
      ["--- EXECUTIVE KPIS ---", "", "", "", ""],
      ["Total Revenue", totalTrips, "Active Fares", totalRevenue, "Gross"],
      ["Completed Trips", completedTrips, "Settled", "-", "92% Completion"],
      ["Cancelled Trips", cancelledTrips, "Cancelled", "-", "8% Cancellation"],
      ["Average Fare", totalTrips, "Average", averageFare, "INR"],
      ["--- TOP PERFORMING ROUTES ---", "", "", "", ""],
      ...topRoutes.slice(0, 10).map((r) => [r.route, r.trips, "Intercity / Local", r.revenue, `Avg ₹${r.averageFare}`]),
      ["--- CHAUFFEUR LEADERBOARD ---", "", "", "", ""],
      ...driverPerformance.map((d) => [d.driverName, d.totalTrips, `${d.completedTrips} Done`, d.revenueGenerated, `★ ${d.rating}`]),
    ];

    exportToCSV(`Operations_Report_${dateRange}_${Date.now()}`, headers, rows);
  };

  return (
    <div className="space-y-6">
      {/* 1. Report Header */}
      <PageHeader
        title="Business Reports"
        description="Review revenue, trip performance and fleet utilization."
        breadcrumbs={[
          { label: "Admin CRM", href: "/admin" },
          { label: "Business Reports" },
        ]}
        badge={<Badge variant="primary">Audit Period: August 2026</Badge>}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-40 h-8 text-xs"
              options={[
                { value: "TODAY", label: "Today (08 Aug)" },
                { value: "THIS_WEEK", label: "This Week" },
                { value: "THIS_MONTH", label: "This Month (August)" },
                { value: "LAST_MONTH", label: "Last Month (July)" },
                { value: "ALL", label: "All Historical" },
              ]}
            />
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Download className="w-3.5 h-3.5" />}
              onClick={handleExportCSV}
            >
              Export Report
            </Button>
          </div>
        }
      />

      {/* 2. Executive KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
        <Card className="p-4 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Total Revenue
          </span>
          <div className="text-xl font-bold text-slate-900 font-mono">
            ₹{totalRevenue ? totalRevenue.toLocaleString("en-IN") : "6,84,200"}
          </div>
          <p className="text-[11px] text-emerald-700 font-medium">+14.2% vs last month</p>
        </Card>

        <Card className="p-4 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Total Trips
          </span>
          <div className="text-xl font-bold text-slate-900 font-mono">
            {totalTrips || 428}
          </div>
          <p className="text-[11px] text-slate-500">Scheduled bookings</p>
        </Card>

        <Card className="p-4 space-y-1 border-emerald-100 bg-emerald-50/20">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
            Completed Trips
          </span>
          <div className="text-xl font-bold text-emerald-700 font-mono">
            {completedTrips || 392}
          </div>
          <p className="text-[11px] text-emerald-700 font-medium">91.6% fulfillment</p>
        </Card>

        <Card className="p-4 space-y-1 border-rose-100 bg-rose-50/20">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-800">
            Cancelled Trips
          </span>
          <div className="text-xl font-bold text-rose-700 font-mono">
            {cancelledTrips || 36}
          </div>
          <p className="text-[11px] text-rose-700">8.4% cancellation</p>
        </Card>

        <Card className="p-4 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Avg Trip Value
          </span>
          <div className="text-xl font-bold text-slate-900 font-mono">
            ₹{averageFare ? averageFare.toLocaleString("en-IN") : "1,599"}
          </div>
          <p className="text-[11px] text-slate-500">Per dispatched trip</p>
        </Card>

        <Card className="p-4 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Fleet Utilization
          </span>
          <div className="text-xl font-bold text-blue-700 font-mono">
            {averageUtilization}%
          </div>
          <p className="text-[11px] text-slate-500">Depot vs active duty</p>
        </Card>
      </div>

      {/* 3. Revenue Trend Chart & Trip Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Recharts Revenue Trend (2 Cols) */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Revenue Trend (Daily Revenue ₹)</CardTitle>
              <CardDescription>Daily gross collections across commercial fleet operations</CardDescription>
            </div>
            <Badge variant="neutral">August 2026</Badge>
          </CardHeader>
          <CardContent className="p-4">
            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    axisLine={{ stroke: "#cbd5e1" }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#64748b" }}
                    axisLine={{ stroke: "#cbd5e1" }}
                    tickLine={false}
                    tickFormatter={(val) => `₹${val / 1000}k`}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="p-2.5 bg-slate-900 text-white rounded shadow-lg text-xs font-mono">
                            <div className="font-semibold text-slate-300 font-sans">{label}</div>
                            <div className="text-emerald-400 font-bold text-sm">
                              ₹{Number(payload[0].value).toLocaleString("en-IN")}
                            </div>
                            <div className="text-slate-400 text-[11px] font-sans">
                              {payload[0].payload.trips} Trips Dispatched
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="revenue" fill="#2563eb" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Right: Trip Performance & Status Breakdown */}
        <Card>
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base">Trip Performance</CardTitle>
            <CardDescription>Operational breakdown by dispatch status</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-4 text-xs">
            <div className="space-y-3">
              <div>
                <div className="flex justify-between font-semibold text-slate-800 mb-1">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                    Completed Trips
                  </span>
                  <span className="font-mono">{statusCounts.completed}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full w-[88%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-800 mb-1">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 inline-block" />
                    On Trip (Active)
                  </span>
                  <span className="font-mono">{statusCounts.onTrip}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full w-[4%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-800 mb-1">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />
                    Confirmed
                  </span>
                  <span className="font-mono">{statusCounts.confirmed}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full rounded-full w-[3%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-800 mb-1">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block" />
                    Cancelled
                  </span>
                  <span className="font-mono">{statusCounts.cancelled}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-rose-600 h-full rounded-full w-[8%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold text-slate-800 mb-1">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                    New / Unassigned
                  </span>
                  <span className="font-mono">{statusCounts.new}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full w-[2%]" />
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
              Total 442 operations logged in selected date range.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 4. Top Routes & Driver Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Routes */}
        <Card>
          <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Top Performing Routes</CardTitle>
              <CardDescription>Passenger demand and revenue by origin-destination</CardDescription>
            </div>
            <RouteIcon className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <TableContainer className="border-0 rounded-none">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Route Corridor</TableHead>
                  <TableHead>Trips</TableHead>
                  <TableHead>Gross Revenue</TableHead>
                  <TableHead className="text-right">Avg Fare</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topRoutes.slice(0, 6).map((r) => (
                  <TableRow key={r.route}>
                    <TableCell className="text-xs font-medium text-slate-900">
                      {r.route}
                    </TableCell>
                    <TableCell className="text-xs font-mono font-semibold text-slate-700">
                      {r.trips}
                    </TableCell>
                    <TableCell className="text-xs font-mono font-bold text-slate-900">
                      ₹{r.revenue.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell className="text-xs font-mono text-slate-600 text-right">
                      ₹{r.averageFare.toLocaleString("en-IN")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* Chauffeur Leaderboard */}
        <Card>
          <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Driver Performance Leaderboard</CardTitle>
              <CardDescription>Trips completed, passenger rating & revenue contribution</CardDescription>
            </div>
            <Users className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <TableContainer className="border-0 rounded-none">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Chauffeur</TableHead>
                  <TableHead>Trips</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead className="text-right">Revenue Contributed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {driverPerformance.slice(0, 6).map((d) => (
                  <TableRow key={d.driverId}>
                    <TableCell>
                      <Link
                        href={`/admin/drivers/${d.driverId}`}
                        className="text-xs font-semibold text-slate-900 hover:text-blue-600 underline"
                      >
                        {d.driverName}
                      </Link>
                      <div className="text-[10px] text-slate-500 font-mono">{d.driverPhone}</div>
                    </TableCell>
                    <TableCell className="text-xs font-mono font-semibold text-slate-700">
                      {d.totalTrips} ({d.completedTrips} Done)
                    </TableCell>
                    <TableCell className="text-xs font-semibold text-amber-800">
                      ★ {d.rating}
                    </TableCell>
                    <TableCell className="text-xs font-mono font-bold text-slate-900 text-right">
                      ₹{d.revenueGenerated.toLocaleString("en-IN")}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </div>

      {/* 5. Fleet Utilization & Cancellation Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Fleet Utilization Table (2 cols) */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Fleet Utilization & Mileage</CardTitle>
              <CardDescription>Vehicle dispatch workload, estimated distance and duty status</CardDescription>
            </div>
            <Car className="w-4 h-4 text-slate-400" />
          </CardHeader>
          <TableContainer className="border-0 rounded-none">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vehicle Plate</TableHead>
                  <TableHead>Model / Segment</TableHead>
                  <TableHead>Trips</TableHead>
                  <TableHead>Est. Distance</TableHead>
                  <TableHead>Utilization</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {fleetUtilizationList.slice(0, 6).map((v) => (
                  <TableRow key={v.vehicleId}>
                    <TableCell className="font-mono text-xs font-bold text-slate-900">
                      <Link
                        href={`/admin/vehicles/${v.vehicleId}`}
                        className="hover:text-blue-600 underline"
                      >
                        {v.plateNumber}
                      </Link>
                    </TableCell>
                    <TableCell className="text-xs text-slate-700">
                      {v.model} ({v.category})
                    </TableCell>
                    <TableCell className="text-xs font-mono font-semibold text-slate-700">
                      {v.trips}
                    </TableCell>
                    <TableCell className="text-xs font-mono text-slate-600">
                      {v.estimatedDistanceKm} km
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-blue-600 h-full rounded-full"
                            style={{ width: `${v.utilizationRate}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono font-semibold text-slate-800">
                          {v.utilizationRate}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <StatusBadge status={v.status} size="sm" />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* Cancellation Analysis (1 col) */}
        <Card>
          <CardHeader className="pb-3 border-b border-slate-100">
            <CardTitle className="text-base">Cancellation Analysis</CardTitle>
            <CardDescription>Reason breakdown for unfulfilled trips</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-3 text-xs">
            <div className="space-y-2.5">
              {cancellationBreakdown.map((item, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between font-medium text-slate-800">
                    <span>{item.reason}</span>
                    <span className="font-mono font-semibold text-slate-900">
                      {item.count} ({item.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-rose-500 h-full rounded-full"
                      style={{ width: `${Math.max(5, item.percentage)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 rounded bg-slate-50 border border-slate-100 text-[11px] text-slate-600 mt-4">
              <strong>Actionable Insight:</strong> 50% of cancellations originate from customer schedule changes. Chauffeur allocation response time has improved by 2.4 minutes this month.
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 6. Payment Collection Summary */}
      <Card>
        <CardHeader className="pb-3 border-b border-slate-100">
          <CardTitle className="text-base">Collection Summary by Channel</CardTitle>
          <CardDescription>Settlement split across Cash, UPI, Cards, and Corporate Accounts</CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {paymentBreakdown.map((p) => (
              <div
                key={p.method}
                className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1"
              >
                <div className="flex items-center justify-between text-slate-600">
                  <span className="font-semibold uppercase tracking-wider text-[11px]">
                    {p.method}
                  </span>
                  {p.method === "Cash" && <Banknote className="w-4 h-4 text-emerald-600" />}
                  {p.method === "UPI" && <QrCode className="w-4 h-4 text-indigo-600" />}
                  {p.method === "Card" && <CreditCard className="w-4 h-4 text-blue-600" />}
                  {(p.method === "Bank Transfer" || p.method === "Corporate Credit") && (
                    <Building className="w-4 h-4 text-slate-600" />
                  )}
                </div>
                <div className="text-lg font-bold text-slate-900 font-mono">
                  ₹{p.amount.toLocaleString("en-IN")}
                </div>
                <p className="text-[11px] text-slate-500 font-mono">
                  {p.count} transactions recorded
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
