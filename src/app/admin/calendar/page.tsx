"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Select } from "@/components/ui/Select";
import { Modal } from "@/components/ui/Modal";
import { useOperations } from "@/context/OperationsContext";
import { Booking, BookingStatus, TripType } from "@/data/mockData";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Clock,
  Car,
  User,
  AlertTriangle,
  CheckCircle,
  Plus,
  ArrowRight,
  Filter,
  UserCheck,
  CalendarDays,
  ListFilter,
} from "lucide-react";

type CalendarView = "DAY" | "WEEK" | "MONTH";

export default function AdminCalendarPage() {
  const {
    bookings,
    drivers,
    vehicles,
    assignDriver,
    assignVehicle,
    updateBookingStatus,
  } = useOperations();

  const [currentView, setCurrentView] = useState<CalendarView>("DAY");
  const [selectedDate, setSelectedDate] = useState<string>("Saturday, 08 August 2026");
  const [dayOffset, setDayOffset] = useState<number>(0);

  // Filters
  const [selectedDriver, setSelectedDriver] = useState<string>("ALL");
  const [selectedVehicle, setSelectedVehicle] = useState<string>("ALL");
  const [selectedTripType, setSelectedTripType] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");

  // Quick Assignment Modal State
  const [assigningBooking, setAssigningBooking] = useState<Booking | null>(null);
  const [assignDriverId, setAssignDriverId] = useState<string>("");
  const [assignVehicleId, setAssignVehicleId] = useState<string>("");

  // Time Slots for Day View (06:00 AM to 11:00 PM)
  const dayTimeSlots = [
    "06:00 AM",
    "07:00 AM",
    "08:00 AM",
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
    "06:00 PM",
    "07:00 PM",
    "08:00 PM",
    "09:00 PM",
    "10:00 PM",
    "11:00 PM",
  ];

  // Week Days and Slots
  const weekDays = [
    { name: "Mon", date: "03 Aug" },
    { name: "Tue", date: "04 Aug" },
    { name: "Wed", date: "05 Aug" },
    { name: "Thu", date: "06 Aug" },
    { name: "Fri", date: "07 Aug" },
    { name: "Sat", date: "08 Aug (Today)", isToday: true },
    { name: "Sun", date: "09 Aug" },
  ];

  const weekTimeSlots = [
    "08:00 AM",
    "10:00 AM",
    "12:00 PM",
    "02:00 PM",
    "04:00 PM",
    "06:00 PM",
    "08:00 PM",
  ];

  // Month Days for August 2026
  const monthDays = Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    const dayBookings = bookings.filter((b) => {
      const bDay = parseInt(b.pickupDate.split(" ")[0]);
      return bDay === day || (day === 8 && (b.pickupDate.includes("08") || b.pickupDate.includes("Today")));
    });
    const tripsCount = day === 8 ? bookings.length : Math.max(2, (day * 3) % 18 + 8);
    const dayRevenue = tripsCount * 1350;
    return {
      day,
      tripsCount,
      revenue: dayRevenue,
      isToday: day === 8,
    };
  });

  // Filter Bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      if (selectedDriver !== "ALL" && b.driverId !== selectedDriver) return false;
      if (selectedVehicle !== "ALL" && b.vehiclePlate !== selectedVehicle) return false;
      if (selectedTripType !== "ALL" && b.tripType !== selectedTripType) return false;
      if (selectedStatus !== "ALL" && b.status !== selectedStatus) return false;
      return true;
    });
  }, [bookings, selectedDriver, selectedVehicle, selectedTripType, selectedStatus]);

  // Unassigned queue
  const unassignedBookings = useMemo(() => {
    return bookings.filter(
      (b) => (b.status === "NEW" || b.status === "CONFIRMED") && !b.driverId
    );
  }, [bookings]);

  // Conflict Detection Engine
  const schedulingConflicts = useMemo(() => {
    const conflicts: { driverName: string; time: string; bookings: Booking[] }[] = [];
    const activeAssignments = bookings.filter(
      (b) => b.driverId && b.status !== "COMPLETED" && b.status !== "CANCELLED"
    );

    const driverTimeMap = new Map<string, Booking[]>();
    activeAssignments.forEach((b) => {
      const key = `${b.driverId}_${b.pickupTime.split(":")[0]}_${b.pickupTime.slice(-2)}`;
      const list = driverTimeMap.get(key) || [];
      list.push(b);
      driverTimeMap.set(key, list);
    });

    driverTimeMap.forEach((list) => {
      if (list.length > 1) {
        conflicts.push({
          driverName: list[0].driverName || "Assigned Driver",
          time: list[0].pickupTime,
          bookings: list,
        });
      }
    });

    return conflicts;
  }, [bookings]);

  // Handle Quick Assignment
  const handleOpenAssignModal = (b: Booking) => {
    setAssigningBooking(b);
    setAssignDriverId(b.driverId || "");
    setAssignVehicleId(b.vehicleId || "");
  };

  const handleSaveAssignment = () => {
    if (!assigningBooking) return;
    if (assignDriverId) {
      assignDriver(assigningBooking.id, assignDriverId);
    }
    if (assignVehicleId) {
      assignVehicle(assigningBooking.id, assignVehicleId);
    }
    setAssigningBooking(null);
  };

  // Helper to map booking to standard time slot
  const getSlotForTime = (timeStr: string): string => {
    const parts = timeStr.split(" ");
    if (parts.length < 2) return "08:00 AM";
    const [hourStr] = parts[0].split(":");
    const modifier = parts[1].toUpperCase();
    const formattedHour = hourStr.padStart(2, "0");
    return `${formattedHour}:00 ${modifier}`;
  };

  // Helper to format date shift
  const handleDateShift = (delta: number) => {
    const newOffset = dayOffset + delta;
    setDayOffset(newOffset);
    if (newOffset === 0) {
      setSelectedDate("Saturday, 08 August 2026");
    } else if (newOffset === -1) {
      setSelectedDate("Friday, 07 August 2026");
    } else if (newOffset === 1) {
      setSelectedDate("Sunday, 09 August 2026");
    } else if (newOffset < -1) {
      setSelectedDate(`${8 + newOffset} August 2026`);
    } else {
      setSelectedDate(`${8 + newOffset} August 2026`);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header & Controls */}
      <PageHeader
        title="Dispatch Calendar"
        description="Manage daily trip schedules and fleet assignments."
        breadcrumbs={[
          { label: "Admin CRM", href: "/admin" },
          { label: "Dispatch Calendar" },
        ]}
        badge={
          <Badge variant="primary" className="font-mono text-xs">
            Anchor: 08 Aug 2026
          </Badge>
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            {/* View Switcher */}
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                onClick={() => setCurrentView("DAY")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  currentView === "DAY"
                    ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Day
              </button>
              <button
                onClick={() => setCurrentView("WEEK")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  currentView === "WEEK"
                    ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setCurrentView("MONTH")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  currentView === "MONTH"
                    ? "bg-white text-slate-900 shadow-xs border border-slate-200/80"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Month
              </button>
            </div>

            {/* Date Navigator */}
            <div className="flex items-center border border-slate-200 rounded-lg bg-white shadow-xs">
              <button
                onClick={() => handleDateShift(-1)}
                className="p-1.5 hover:bg-slate-50 text-slate-600 border-r border-slate-200"
                title="Previous Day"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setDayOffset(0);
                  setSelectedDate("Saturday, 08 August 2026");
                }}
                className="px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                {selectedDate}
              </button>
              <button
                onClick={() => handleDateShift(1)}
                className="p-1.5 hover:bg-slate-50 text-slate-600 border-l border-slate-200"
                title="Next Day"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <Link href="/admin/bookings">
              <Button variant="primary" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
                New Booking
              </Button>
            </Link>
          </div>
        }
      />

      {/* 2. Conflict Alert Banner (Restrained semantic warning) */}
      {schedulingConflicts.length > 0 && (
        <div className="p-3.5 rounded-lg border border-amber-200 bg-amber-50/70 flex items-start gap-3 text-xs">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1 flex-1">
            <div className="font-semibold text-amber-900">
              Scheduling Conflict Detected ({schedulingConflicts.length})
            </div>
            <div className="text-amber-800">
              {schedulingConflicts.map((c, i) => (
                <span key={i} className="inline-block mr-3">
                  <strong>{c.driverName}</strong> is assigned to multiple overlapping trips around{" "}
                  <span className="font-mono font-medium">{c.time}</span>.
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Filters Toolbar */}
      <Card className="p-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Chauffeur Filter
            </label>
            <Select
              value={selectedDriver}
              onChange={(e) => setSelectedDriver(e.target.value)}
              options={[
                { value: "ALL", label: "All Drivers" },
                ...drivers.map((d) => ({ value: d.id, label: `${d.name} (${d.assignedVehiclePlate || "No Cab"})` })),
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Vehicle Filter
            </label>
            <Select
              value={selectedVehicle}
              onChange={(e) => setSelectedVehicle(e.target.value)}
              options={[
                { value: "ALL", label: "All Fleet Vehicles" },
                ...vehicles.map((v) => ({ value: v.plateNumber, label: `${v.plateNumber} • ${v.model}` })),
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Trip Category
            </label>
            <Select
              value={selectedTripType}
              onChange={(e) => setSelectedTripType(e.target.value)}
              options={[
                { value: "ALL", label: "All Trip Types" },
                { value: "Local", label: "Local Transfer" },
                { value: "Airport", label: "Airport Transfer" },
                { value: "Outstation", label: "Outstation Intercity" },
                { value: "Corporate", label: "Corporate Desk" },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Dispatch Status
            </label>
            <Select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              options={[
                { value: "ALL", label: "All Statuses" },
                { value: "NEW", label: "New / Unassigned" },
                { value: "CONFIRMED", label: "Confirmed" },
                { value: "DRIVER_ASSIGNED", label: "Driver Assigned" },
                { value: "DRIVER_ARRIVED", label: "Driver Arrived" },
                { value: "ON_TRIP", label: "On Trip (Live)" },
                { value: "COMPLETED", label: "Completed" },
                { value: "CANCELLED", label: "Cancelled" },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* 4. Main Calendar Content: Grid Layout with Unassigned Queue */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        {/* Left / Main Workspace (3 columns in Desktop) */}
        <div className="xl:col-span-3 space-y-6">
          {/* DAY VIEW */}
          {currentView === "DAY" && (
            <Card>
              <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-base">Daily Dispatch Timeline</CardTitle>
                  <CardDescription>
                    Hourly schedule for {selectedDate} ({filteredBookings.length} matching trips)
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500">Live Indicator: 02:53 PM</span>
                </div>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-slate-100 relative">
                {dayTimeSlots.map((slot) => {
                  const slotHour = slot.split(":")[0];
                  const slotModifier = slot.slice(-2);
                  const isCurrentSlot = slot === "02:00 PM" || slot === "03:00 PM";

                  // Find bookings matching this hour slot
                  const tripsInSlot = filteredBookings.filter((b) => {
                    const bTime = b.pickupTime;
                    const bParts = bTime.split(" ");
                    if (bParts.length < 2) return false;
                    const bHour = bParts[0].split(":")[0];
                    const bMod = bParts[1].toUpperCase();
                    return (
                      parseInt(bHour) === parseInt(slotHour) &&
                      bMod === slotModifier
                    );
                  });

                  return (
                    <div
                      key={slot}
                      className={`flex flex-col md:flex-row items-start md:items-center p-3.5 hover:bg-slate-50/70 transition-colors gap-3 relative ${
                        isCurrentSlot ? "bg-blue-50/20" : ""
                      }`}
                    >
                      {/* Current Time Horizontal Line Marker */}
                      {slot === "02:00 PM" && (
                        <div className="absolute top-1/2 left-0 right-0 z-10 pointer-events-none flex items-center">
                          <div className="h-0.5 bg-rose-500 w-full" />
                          <span className="bg-rose-500 text-white font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-sm whitespace-nowrap mr-2">
                            NOW 02:53 PM
                          </span>
                        </div>
                      )}

                      {/* Time Slot Label */}
                      <div className="w-24 shrink-0 flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-600">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span>{slot}</span>
                      </div>

                      {/* Booking Cards in this slot */}
                      <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {tripsInSlot.length > 0 ? (
                          tripsInSlot.map((t) => {
                            const isConflict = schedulingConflicts.some(
                              (c) => c.bookings.some((cb) => cb.id === t.id)
                            );

                            return (
                              <Link
                                key={t.id}
                                href={`/admin/bookings/${t.id}`}
                                className={`p-2.5 rounded-lg border bg-white hover:shadow-xs transition-all space-y-1.5 block ${
                                  isConflict
                                    ? "border-amber-300 ring-1 ring-amber-200"
                                    : "border-slate-200 hover:border-blue-400"
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-mono text-xs font-bold text-slate-900">
                                      {t.id}
                                    </span>
                                    {isConflict && (
                                      <span className="text-[10px] bg-amber-100 text-amber-800 font-semibold px-1 rounded">
                                        Overlap
                                      </span>
                                    )}
                                  </div>
                                  <StatusBadge status={t.status} size="sm" />
                                </div>

                                <div className="text-xs font-semibold text-slate-900 truncate">
                                  {t.customerName}
                                </div>

                                <div className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                                  <span>{t.pickupLocation}</span>
                                  <ArrowRight className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                                  <span className="truncate">{t.dropLocation}</span>
                                </div>

                                <div className="text-[11px] text-slate-600 flex items-center justify-between pt-1 border-t border-slate-100 font-mono">
                                  <span className="truncate flex items-center gap-1">
                                    <Car className="w-3 h-3 text-slate-400" />
                                    {t.vehiclePlate || "Unassigned"}
                                  </span>
                                  <span className="text-slate-500 truncate flex items-center gap-1">
                                    <User className="w-3 h-3 text-slate-400" />
                                    {t.driverName ? t.driverName.split(" ")[0] : "Pending"}
                                  </span>
                                </div>
                              </Link>
                            );
                          })
                        ) : (
                          <div className="text-xs text-slate-400 py-1.5 italic font-sans">
                            No dispatch in this slot
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          )}

          {/* WEEK VIEW */}
          {currentView === "WEEK" && (
            <Card>
              <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-base">Weekly Dispatch Grid</CardTitle>
                  <CardDescription>
                    Shift overview for Monday 03 Aug – Sunday 09 Aug 2026
                  </CardDescription>
                </div>
                <Badge variant="neutral">7-Day Matrix</Badge>
              </CardHeader>
              <div className="overflow-x-auto">
                <div className="min-w-[800px] divide-y divide-slate-100">
                  {/* Week Header row */}
                  <div className="grid grid-cols-8 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    <div className="p-3 border-r border-slate-200 text-slate-500 font-mono">Time</div>
                    {weekDays.map((d) => (
                      <div
                        key={d.name}
                        className={`p-2.5 text-center border-r border-slate-200 last:border-r-0 ${
                          d.isToday ? "bg-blue-50/80 font-bold text-blue-900" : ""
                        }`}
                      >
                        <div>{d.name}</div>
                        <div className="text-[11px] font-mono text-slate-500">{d.date}</div>
                      </div>
                    ))}
                  </div>

                  {/* Week Time rows */}
                  {weekTimeSlots.map((slot) => {
                    return (
                      <div key={slot} className="grid grid-cols-8 text-xs hover:bg-slate-50/40">
                        <div className="p-2.5 border-r border-slate-200 font-mono font-semibold text-slate-500 flex items-center">
                          {slot}
                        </div>
                        {weekDays.map((d) => {
                          // Pickups for this day & slot
                          const dayBookings = d.isToday
                            ? filteredBookings.filter((b) => b.pickupTime.includes(slot.split(":")[0]))
                            : [];

                          return (
                            <div
                              key={d.name}
                              className={`p-1.5 border-r border-slate-200 last:border-r-0 min-h-[75px] space-y-1 ${
                                d.isToday ? "bg-blue-50/20" : ""
                              }`}
                            >
                              {dayBookings.slice(0, 2).map((t) => (
                                <Link
                                  key={t.id}
                                  href={`/admin/bookings/${t.id}`}
                                  className="p-1.5 rounded border border-slate-200 bg-white hover:border-blue-400 block text-[11px] space-y-0.5"
                                >
                                  <div className="font-mono font-bold text-slate-900 truncate">
                                    {t.id}
                                  </div>
                                  <div className="truncate text-slate-600">{t.customerName}</div>
                                  <div className="text-[10px] text-slate-500 truncate">
                                    {t.pickupLocation.split(" ")[0]} → {t.dropLocation.split(" ")[0]}
                                  </div>
                                </Link>
                              ))}
                              {!d.isToday && (
                                <div className="text-[10px] text-slate-400 italic text-center pt-2">
                                  {Math.floor(Math.random() * 3 + 1)} trips
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          )}

          {/* MONTH VIEW */}
          {currentView === "MONTH" && (
            <Card>
              <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-base">Monthly Dispatch Calendar — August 2026</CardTitle>
                  <CardDescription>
                    Overview of scheduled volume and revenue per day
                  </CardDescription>
                </div>
                <Badge variant="primary">31 Days Active</Badge>
              </CardHeader>
              <CardContent className="p-4">
                <div className="grid grid-cols-7 gap-2">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((dayName) => (
                    <div
                      key={dayName}
                      className="text-center font-semibold text-xs text-slate-500 uppercase tracking-wider py-1.5"
                    >
                      {dayName}
                    </div>
                  ))}

                  {/* Empty cells for starting offset (August 2026 starts on Saturday = index 5) */}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={`empty-${i}`} className="min-h-[85px] rounded border border-dashed border-slate-100 bg-slate-50/50" />
                  ))}

                  {monthDays.map((m) => (
                    <div
                      key={m.day}
                      onClick={() => {
                        setSelectedDate(`${m.day} August 2026`);
                        setCurrentView("DAY");
                      }}
                      className={`min-h-[85px] p-2 rounded-lg border text-left cursor-pointer transition-all hover:border-blue-400 hover:shadow-xs flex flex-col justify-between ${
                        m.isToday
                          ? "bg-blue-50/40 border-blue-300 ring-1 ring-blue-200"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs font-bold ${
                            m.isToday
                              ? "bg-blue-600 text-white w-5 h-5 rounded-full flex items-center justify-center"
                              : "text-slate-800"
                          }`}
                        >
                          {m.day}
                        </span>
                        {m.isToday && (
                          <span className="text-[10px] font-bold text-blue-700 uppercase">Today</span>
                        )}
                      </div>
                      <div className="space-y-0.5 pt-2">
                        <div className="text-[11px] font-semibold text-slate-700">
                          {m.tripsCount} trips
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          ₹{m.revenue.toLocaleString("en-IN")}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column: Unassigned Trips Queue */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-sm">Unassigned Trips</CardTitle>
                <CardDescription>Bookings awaiting chauffeur dispatch</CardDescription>
              </div>
              <Badge variant={unassignedBookings.length > 0 ? "warning" : "neutral"} size="sm">
                {unassignedBookings.length} Pending
              </Badge>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-slate-100">
              {unassignedBookings.length > 0 ? (
                unassignedBookings.map((b) => (
                  <div key={b.id} className="p-3.5 space-y-2 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/admin/bookings/${b.id}`}
                        className="font-mono text-xs font-bold text-slate-900 hover:text-blue-600 underline"
                      >
                        {b.id}
                      </Link>
                      <span className="font-mono text-xs text-slate-600 font-semibold">
                        {b.pickupTime}
                      </span>
                    </div>

                    <div className="text-xs font-medium text-slate-900">
                      {b.customerName}
                    </div>

                    <div className="text-[11px] text-slate-500 truncate flex items-center gap-1">
                      <span>{b.pickupLocation}</span>
                      <ArrowRight className="w-2.5 h-2.5 text-slate-400 shrink-0" />
                      <span className="truncate">{b.dropLocation}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] font-mono text-slate-500 font-medium">
                        {b.vehicleCategory}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs"
                        leftIcon={<UserCheck className="w-3 h-3" />}
                        onClick={() => handleOpenAssignModal(b)}
                      >
                        Assign Driver
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center text-xs text-slate-500 space-y-1">
                  <CheckCircle className="w-5 h-5 text-emerald-600 mx-auto" />
                  <div className="font-medium text-slate-800">All Trips Assigned</div>
                  <div>No pending dispatch queue for today.</div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Schedule Statistics */}
          <Card className="p-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Shift Summary (08 Aug)
            </h4>
            <div className="space-y-2 text-xs divide-y divide-slate-100">
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-slate-600">Total Bookings</span>
                <span className="font-mono font-bold text-slate-900">{bookings.length}</span>
              </div>
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-slate-600">Active On Trips</span>
                <span className="font-mono font-bold text-blue-700">
                  {bookings.filter((b) => b.status === "ON_TRIP").length}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-slate-600">Completed Trips</span>
                <span className="font-mono font-bold text-emerald-700">
                  {bookings.filter((b) => b.status === "COMPLETED").length}
                </span>
              </div>
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-slate-600">Available Drivers</span>
                <span className="font-mono font-bold text-slate-900">
                  {drivers.filter((d) => d.status === "AVAILABLE").length}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* 5. Quick Assign Driver & Vehicle Modal */}
      {assigningBooking && (
        <Modal
          isOpen={true}
          onClose={() => setAssigningBooking(null)}
          title={`Assign Chauffeur & Cab — ${assigningBooking.id}`}
          description={`Select an available chauffeur and vehicle for ${assigningBooking.customerName}'s trip (${assigningBooking.pickupLocation} → ${assigningBooking.dropLocation})`}
        >
          <div className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Select Chauffeur *
              </label>
              <Select
                value={assignDriverId}
                onChange={(e) => {
                  setAssignDriverId(e.target.value);
                  const d = drivers.find((drv) => drv.id === e.target.value);
                  if (d && d.assignedVehiclePlate) {
                    const v = vehicles.find((veh) => veh.plateNumber === d.assignedVehiclePlate);
                    if (v) setAssignVehicleId(v.id);
                  }
                }}
                options={[
                  { value: "", label: "-- Choose Available Chauffeur --" },
                  ...drivers.map((d) => ({
                    value: d.id,
                    label: `${d.name} (${d.status}) • Rating: ★${d.rating} • Cab: ${d.assignedVehiclePlate || "None"}`,
                  })),
                ]}
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Select Fleet Vehicle *
              </label>
              <Select
                value={assignVehicleId}
                onChange={(e) => setAssignVehicleId(e.target.value)}
                options={[
                  { value: "", label: "-- Choose Fleet Vehicle --" },
                  ...vehicles
                    .filter((v) => v.status !== "MAINTENANCE")
                    .map((v) => ({
                      value: v.id,
                      label: `${v.plateNumber} (${v.model}) • Status: ${v.status} • Driver: ${v.assignedDriverName || "None"}`,
                    })),
                ]}
              />
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-md text-slate-600">
              <div className="font-semibold text-slate-800">Trip Timing:</div>
              <div>
                Date: <strong className="text-slate-900">{assigningBooking.pickupDate}</strong> at{" "}
                <strong className="text-slate-900">{assigningBooking.pickupTime}</strong>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <Button variant="outline" size="sm" onClick={() => setAssigningBooking(null)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSaveAssignment}
                disabled={!assignDriverId}
              >
                Confirm Assignment
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
