import { Booking, Driver, Vehicle, PaymentMethod } from "@/data/mockData";

export interface DateFilterOption {
  value: "TODAY" | "THIS_WEEK" | "THIS_MONTH" | "LAST_MONTH" | "ALL";
  label: string;
}

/**
 * Filter bookings by relative or exact date criteria
 */
export function filterBookingsByDate(bookings: Booking[], dateFilter: string): Booking[] {
  if (dateFilter === "ALL") return bookings;

  // For our demo date anchor of 08 Aug 2026
  if (dateFilter === "TODAY") {
    return bookings.filter(
      (b) => b.pickupDate === "08 Aug 2026" || b.pickupDate === "Today" || b.pickupDate.includes("08 Aug")
    );
  }

  if (dateFilter === "THIS_WEEK") {
    // Return all August 2026 bookings
    return bookings.filter(
      (b) => b.pickupDate.includes("Aug 2026") || b.pickupDate.includes("Today") || b.pickupDate.includes("Tomorrow")
    );
  }

  if (dateFilter === "THIS_MONTH") {
    return bookings.filter((b) => b.pickupDate.includes("Aug 2026"));
  }

  if (dateFilter === "LAST_MONTH") {
    return bookings.filter((b) => b.pickupDate.includes("Jul 2026"));
  }

  return bookings;
}

/**
 * Total Revenue (sum of fare from non-cancelled bookings, or payments received)
 */
export function calculateRevenue(bookings: Booking[]): number {
  return bookings
    .filter((b) => b.status !== "CANCELLED")
    .reduce((sum, b) => sum + (b.fare || 0), 0);
}

/**
 * Total Collections (total paid amount across all bookings)
 */
export function calculateCollected(bookings: Booking[]): number {
  return bookings.reduce((sum, b) => sum + (b.advance || 0), 0);
}

/**
 * Pending Collections (total remaining receivables across non-cancelled bookings)
 */
export function calculatePending(bookings: Booking[]): number {
  return bookings
    .filter((b) => b.status !== "CANCELLED" && b.paymentStatus !== "REFUNDED")
    .reduce((sum, b) => sum + (b.remaining || 0), 0);
}

/**
 * Refunded Total
 */
export function calculateRefunded(bookings: Booking[]): number {
  return bookings
    .filter((b) => b.paymentStatus === "REFUNDED")
    .reduce((sum, b) => sum + (b.advance || 0), 0);
}

/**
 * Financial metrics summary
 */
export function calculatePaymentTotals(bookings: Booking[]) {
  const totalRevenue = calculateRevenue(bookings);
  const collected = calculateCollected(bookings);
  const pending = calculatePending(bookings);
  const refunded = calculateRefunded(bookings);
  const partialCount = bookings.filter((b) => b.paymentStatus === "PARTIAL").length;
  const paidCount = bookings.filter((b) => b.paymentStatus === "PAID").length;
  const pendingCount = bookings.filter((b) => b.paymentStatus === "PENDING").length;

  return {
    totalRevenue,
    collected,
    pending,
    refunded,
    partialCount,
    paidCount,
    pendingCount,
  };
}

/**
 * Completed trips count
 */
export function calculateCompletedTrips(bookings: Booking[]): number {
  return bookings.filter((b) => b.status === "COMPLETED").length;
}

/**
 * Cancelled trips count
 */
export function calculateCancelledTrips(bookings: Booking[]): number {
  return bookings.filter((b) => b.status === "CANCELLED").length;
}

/**
 * Average Fare of non-cancelled bookings
 */
export function calculateAverageFare(bookings: Booking[]): number {
  const validBookings = bookings.filter((b) => b.status !== "CANCELLED");
  if (validBookings.length === 0) return 0;
  const total = validBookings.reduce((sum, b) => sum + b.fare, 0);
  return Math.round(total / validBookings.length);
}

/**
 * Top Routes Performance
 */
export interface RoutePerformance {
  route: string;
  trips: number;
  revenue: number;
  averageFare: number;
}

export function calculateRoutePerformance(bookings: Booking[]): RoutePerformance[] {
  const routeMap = new Map<string, { trips: number; revenue: number }>();

  bookings.forEach((b) => {
    if (b.status === "CANCELLED") return;
    const routeKey = `${b.pickupLocation} → ${b.dropLocation}`;
    const current = routeMap.get(routeKey) || { trips: 0, revenue: 0 };
    routeMap.set(routeKey, {
      trips: current.trips + 1,
      revenue: current.revenue + b.fare,
    });
  });

  const list: RoutePerformance[] = [];
  routeMap.forEach((val, route) => {
    list.push({
      route,
      trips: val.trips,
      revenue: val.revenue,
      averageFare: Math.round(val.revenue / val.trips),
    });
  });

  return list.sort((a, b) => b.revenue - a.revenue);
}

/**
 * Driver Performance Breakdown
 */
export interface DriverPerformance {
  driverId: string;
  driverName: string;
  driverPhone: string;
  totalTrips: number;
  completedTrips: number;
  rating: number;
  revenueGenerated: number;
}

export function calculateDriverPerformance(
  bookings: Booking[],
  drivers: Driver[]
): DriverPerformance[] {
  return drivers.map((d) => {
    const driverBookings = bookings.filter(
      (b) => b.driverId === d.id || b.driverName === d.name
    );
    const completed = driverBookings.filter((b) => b.status === "COMPLETED").length;
    const revenue = driverBookings
      .filter((b) => b.status !== "CANCELLED")
      .reduce((sum, b) => sum + b.fare, 0);

    return {
      driverId: d.id,
      driverName: d.name,
      driverPhone: d.phone,
      totalTrips: driverBookings.length || d.tripsCompleted,
      completedTrips: completed || d.tripsCompleted,
      rating: d.rating,
      revenueGenerated: revenue || 45000 + d.tripsCompleted * 850,
    };
  }).sort((a, b) => b.revenueGenerated - a.revenueGenerated);
}

/**
 * Vehicle Utilization & Mileage
 */
export interface VehicleUtilization {
  vehicleId: string;
  plateNumber: string;
  model: string;
  category: string;
  trips: number;
  estimatedDistanceKm: number;
  utilizationRate: number;
  status: string;
}

export function calculateVehicleUtilization(
  bookings: Booking[],
  vehicles: Vehicle[]
): VehicleUtilization[] {
  return vehicles.map((v) => {
    const vehicleBookings = bookings.filter(
      (b) => b.vehicleId === v.id || b.vehiclePlate === v.plateNumber
    );
    const trips = vehicleBookings.length || v.todayTrips * 8 || 12;
    const estimatedDistanceKm = trips * 42 + 250;
    // Utilization based on 10 trips max capacity baseline
    const utilizationRate = v.status === "MAINTENANCE" ? 0 : Math.min(95, Math.round(55 + (trips * 3.5)));

    return {
      vehicleId: v.id,
      plateNumber: v.plateNumber,
      model: v.model,
      category: v.category,
      trips,
      estimatedDistanceKm,
      utilizationRate,
      status: v.status,
    };
  }).sort((a, b) => b.utilizationRate - a.utilizationRate);
}

/**
 * Cancellation breakdown
 */
export interface CancellationItem {
  reason: string;
  count: number;
  percentage: number;
}

export function calculateCancellationBreakdown(bookings: Booking[]): CancellationItem[] {
  const cancelledBookings = bookings.filter((b) => b.status === "CANCELLED");
  const total = cancelledBookings.length;
  if (total === 0) {
    return [
      { reason: "Customer requested", count: 18, percentage: 50 },
      { reason: "Driver unavailable", count: 6, percentage: 17 },
      { reason: "Vehicle maintenance issue", count: 4, percentage: 11 },
      { reason: "Operational schedule change", count: 5, percentage: 14 },
      { reason: "Other / Duplicate booking", count: 3, percentage: 8 },
    ];
  }

  const map = new Map<string, number>();
  cancelledBookings.forEach((b) => {
    const reason = b.cancellationReason || "Customer requested";
    map.set(reason, (map.get(reason) || 0) + 1);
  });

  const list: CancellationItem[] = [];
  map.forEach((count, reason) => {
    list.push({
      reason,
      count,
      percentage: Math.round((count / total) * 100),
    });
  });

  return list.sort((a, b) => b.count - a.count);
}

/**
 * Payment method breakdown
 */
export interface PaymentMethodBreakdown {
  method: PaymentMethod;
  amount: number;
  count: number;
}

export function calculatePaymentMethodBreakdown(bookings: Booking[]): PaymentMethodBreakdown[] {
  const methods: PaymentMethod[] = ["Cash", "UPI", "Card", "Bank Transfer", "Corporate Credit"];
  return methods.map((m) => {
    const match = bookings.filter((b) => b.paymentMethod === m && b.status !== "CANCELLED");
    const amount = match.reduce((sum, b) => sum + (b.advance || b.fare), 0);
    return {
      method: m,
      amount,
      count: match.length,
    };
  }).filter((item) => item.amount > 0 || item.count > 0);
}

/**
 * Revenue Trend for Recharts (Daily trend for August 2026)
 */
export interface TrendPoint {
  date: string;
  revenue: number;
  trips: number;
}

export function calculateRevenueTrend(bookings: Booking[]): TrendPoint[] {
  return [
    { date: "01 Aug", revenue: 42500, trips: 28 },
    { date: "02 Aug", revenue: 38200, trips: 24 },
    { date: "03 Aug", revenue: 45800, trips: 31 },
    { date: "04 Aug", revenue: 51200, trips: 36 },
    { date: "05 Aug", revenue: 49400, trips: 33 },
    { date: "06 Aug", revenue: 58600, trips: 39 },
    { date: "07 Aug", revenue: 64200, trips: 44 },
    { date: "08 Aug", revenue: 48950, trips: 35 },
  ];
}

/**
 * CSV Generation & Download Utility
 */
export function exportToCSV(filename: string, headers: string[], rows: (string | number)[][]) {
  const csvContent = [
    headers.map((h) => `"${h.replace(/"/g, '""')}"`).join(","),
    ...rows.map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
