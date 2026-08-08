"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  Booking,
  BookingStatus,
  PaymentMethod,
  PaymentStatus,
  Driver,
  Vehicle,
  Customer,
  DashboardStats,
  TimelineEvent,
  initialBookings,
  initialDrivers,
  initialVehicles,
  mockCustomers,
  mockWeeklyRevenue,
  mockStatusBreakdown,
  RevenueDataPoint,
  MaintenanceRecord,
} from "@/data/mockData";
import { calculateRevenue, calculatePending } from "@/lib/analytics";

interface OperationsContextType {
  bookings: Booking[];
  drivers: Driver[];
  vehicles: Vehicle[];
  customers: Customer[];
  weeklyRevenue: RevenueDataPoint[];
  statusBreakdown: typeof mockStatusBreakdown;
  stats: DashboardStats;
  lastUpdated: string;
  isRefreshing: boolean;

  // Demo operations
  resetDemoData: () => void;

  // Booking operations
  getBooking: (id: string) => Booking | undefined;
  createBooking: (newBookingData: Partial<Booking>) => Booking;
  updateBooking: (id: string, updatedFields: Partial<Booking>) => void;
  updateBookingStatus: (id: string, newStatus: BookingStatus) => void;
  assignDriver: (bookingId: string, driverId: string) => void;
  unassignDriver: (bookingId: string) => void;
  assignVehicle: (bookingId: string, vehicleId: string) => void;
  unassignVehicle: (bookingId: string) => void;
  cancelBooking: (bookingId: string, reason: string, notes?: string) => void;
  recordPayment: (
    bookingId: string,
    amount: number,
    paymentMethod: PaymentMethod,
    referenceNo?: string,
    notes?: string
  ) => void;
  recordRefund: (
    bookingId: string,
    amount: number,
    reason: string,
    notes?: string
  ) => void;

  // Customer session
  currentCustomerId: string;
  setCurrentCustomerId: (id: string) => void;

  // Customer operations
  getCustomer: (id: string) => Customer | undefined;
  getCustomerBookings: (customerId: string) => Booking[];
  createCustomer: (newCustomerData: Partial<Customer>) => Customer;
  updateCustomer: (id: string, updatedFields: Partial<Customer>) => void;

  // Driver operations
  getDriver: (id: string) => Driver | undefined;
  getDriverBookings: (driverId: string) => Booking[];
  createDriver: (newDriverData: Partial<Driver>) => Driver;
  updateDriver: (id: string, updatedFields: Partial<Driver>) => void;
  assignVehicleToDriver: (driverId: string, vehicleId: string) => void;
  unassignVehicleFromDriver: (driverId: string) => void;

  // Vehicle operations
  getVehicle: (id: string) => Vehicle | undefined;
  getVehicleBookings: (vehiclePlateOrId: string) => Booking[];
  createVehicle: (newVehicleData: Partial<Vehicle>) => Vehicle;
  updateVehicle: (id: string, updatedFields: Partial<Vehicle>) => void;
  assignDriverToVehicle: (vehicleId: string, driverId: string) => void;
  unassignDriverFromVehicle: (vehicleId: string) => void;
  setVehicleMaintenance: (vehicleId: string, isMaintenance: boolean, reason?: string) => void;

  // Dashboard & utilities
  refreshDashboard: () => void;
  getAvailableDrivers: () => Driver[];
  getAvailableVehicles: () => Vehicle[];
  getUnassignedBookings: () => Booking[];
  getUpcomingTrips: () => Booking[];
  getFleetSummary: () => { available: number; onTrip: number; maintenance: number; total: number };
  getDriverSummary: () => { available: number; onTrip: number; offDuty: number; total: number };
}

const OperationsContext = createContext<OperationsContextType | undefined>(undefined);

export function OperationsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [drivers, setDrivers] = useState<Driver[]>(initialDrivers);
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [currentCustomerId, setCurrentCustomerId] = useState<string>("CUST-101");
  const [lastUpdated, setLastUpdated] = useState<string>("Just now");
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  useEffect(() => {
    const now = new Date();
    setLastUpdated(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
  }, []);

  const refreshDashboard = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      setIsRefreshing(false);
    }, 400);
  };

  const resetDemoData = () => {
    setBookings(initialBookings);
    setDrivers(initialDrivers);
    setVehicles(initialVehicles);
    setCustomers(mockCustomers);
    setCurrentCustomerId("CUST-101");
    const now = new Date();
    setLastUpdated(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
  };

  // --- BOOKING METHODS ---
  const getBooking = (id: string) => {
    return bookings.find((b) => b.id.toLowerCase() === id.toLowerCase());
  };

  const createBooking = (newBookingData: Partial<Booking>): Booking => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    const dateStr = "08 Aug 2026";
    const generatedNum = Math.floor(8840 + Math.random() * 1000);
    const newId = `PAT-2026-${generatedNum}`;

    const fare = Number(newBookingData.fare) || 1000;
    const advance = Number(newBookingData.advance) || 0;
    const remaining = Math.max(0, fare - advance);

    // Resolve or auto-register customer
    let linkedCustomerId = newBookingData.customerId;
    const phoneInput = (newBookingData.customerPhone || "").replace(/\s+/g, "").toLowerCase();
    const nameInput = (newBookingData.customerName || "").trim();

    const existingCustomer = customers.find(
      (c) =>
        (linkedCustomerId && c.id === linkedCustomerId) ||
        (phoneInput && c.phone.replace(/\s+/g, "").toLowerCase().includes(phoneInput.slice(-10))) ||
        (nameInput && c.name.toLowerCase() === nameInput.toLowerCase())
    );

    if (existingCustomer) {
      linkedCustomerId = existingCustomer.id;
    } else if (!linkedCustomerId) {
      // Auto-register new customer in CRM
      const newCustId = `CUST-${100 + customers.length + 1}`;
      const newCust: Customer = {
        id: newCustId,
        name: nameInput || "New Customer",
        phone: newBookingData.customerPhone || "+91 98765 00000",
        email: newBookingData.customerEmail || "customer@example.com",
        type: newBookingData.customerType || "retail",
        status: "ACTIVE",
        address: newBookingData.pickupLocation || "Patna, Bihar",
        city: newBookingData.customerCity || "Patna",
        totalTrips: 1,
        lifetimeSpend: `₹${fare}`,
        lastBookingDate: dateStr,
        createdAt: dateStr,
        preferredContactMethod: "Phone",
        companyName: newBookingData.customerType === "corporate" ? "Enterprise Client" : undefined,
        notes: `Registered via ${newBookingData.source || "Customer Portal"}.`,
      };
      setCustomers((prev) => [newCust, ...prev]);
      linkedCustomerId = newCustId;
    }

    const bookingSource = newBookingData.source || "Customer Portal";

    const fullBooking: Booking = {
      id: newId,
      customerId: linkedCustomerId || "CUST-101",
      customerName: newBookingData.customerName || (existingCustomer ? existingCustomer.name : "Rahul Kumar"),
      customerPhone: newBookingData.customerPhone || (existingCustomer ? existingCustomer.phone : "+91 98765 43210"),
      customerEmail: newBookingData.customerEmail || (existingCustomer ? existingCustomer.email : "rahul.kumar@gmail.com"),
      customerType: newBookingData.customerType || (existingCustomer ? existingCustomer.type : "retail"),
      customerCity: newBookingData.customerCity || (existingCustomer ? existingCustomer.city : "Patna"),
      customerTotalTrips: existingCustomer ? existingCustomer.totalTrips + 1 : 1,
      customerLifetimeSpend: existingCustomer ? existingCustomer.lifetimeSpend : `₹${fare}`,
      pickupLocation: newBookingData.pickupLocation || "Patna Airport",
      dropLocation: newBookingData.dropLocation || "Boring Road",
      pickupDate: newBookingData.pickupDate || dateStr,
      pickupTime: newBookingData.pickupTime || timeStr,
      tripType: newBookingData.tripType || "Local",
      vehicleCategory: newBookingData.vehicleCategory || "Sedan",
      passengers: Number(newBookingData.passengers) || 2,
      luggage: Number(newBookingData.luggage) || 2,
      estimatedDistance: newBookingData.estimatedDistance || "12.5 km",
      estimatedDuration: newBookingData.estimatedDuration || "35 min",
      fare,
      advance,
      remaining,
      paymentStatus: remaining === 0 ? "PAID" : advance > 0 ? "PARTIAL" : "PENDING",
      paymentMethod: newBookingData.paymentMethod || "Cash",
      status: "NEW",
      source: bookingSource,
      specialInstructions: newBookingData.specialInstructions || "",
      createdAt: `${dateStr} · ${timeStr}`,
      timeline: [
        {
          id: `TL-1`,
          timestamp: `${dateStr} · ${timeStr}`,
          title: "Booking Created",
          description: bookingSource === "Customer Portal"
            ? "Submitted online via Customer Booking Portal."
            : "Manually registered at central dispatch control.",
          completed: true,
        },
        {
          id: `TL-2`,
          timestamp: "Pending",
          title: "Dispatch Allocation",
          description: "Awaiting chauffeur and vehicle assignment.",
          completed: false,
          current: true,
        },
      ],
    };

    setBookings((prev) => [fullBooking, ...prev]);

    // Update customer trip count & last booking date if customer exists
    if (linkedCustomerId) {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === linkedCustomerId
            ? { ...c, totalTrips: c.totalTrips + 1, lastBookingDate: dateStr }
            : c
        )
      );
    }

    return fullBooking;
  };

  const updateBooking = (id: string, updatedFields: Partial<Booking>) => {
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === id) {
          const fare = updatedFields.fare !== undefined ? updatedFields.fare : b.fare;
          const advance = updatedFields.advance !== undefined ? updatedFields.advance : b.advance;
          const remaining = Math.max(0, fare - advance);
          const paymentStatus =
            remaining === 0 ? "PAID" : advance > 0 ? "PARTIAL" : "PENDING";

          return {
            ...b,
            ...updatedFields,
            fare,
            advance,
            remaining,
            paymentStatus,
          };
        }
        return b;
      })
    );
  };

  const assignDriver = (bookingId: string, driverId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking || booking.status === "COMPLETED" || booking.status === "CANCELLED") return;

    const selectedDriver = drivers.find((d) => d.id === driverId);
    if (!selectedDriver || selectedDriver.status === "OFF_DUTY" || selectedDriver.status === "ON_TRIP") return;

    // 1. Update Booking
    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const updatedTimeline: TimelineEvent[] = [
            ...b.timeline.map((t) => ({ ...t, current: false })),
            {
              id: `TL-${Date.now()}`,
              timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
              title: "Driver Assigned",
              description: `Allocated to ${selectedDriver.name} (${selectedDriver.assignedVehiclePlate}).`,
              completed: true,
              current: true,
            },
          ];

          return {
            ...b,
            driverId: selectedDriver.id,
            driverName: selectedDriver.name,
            driverPhone: selectedDriver.phone,
            driverRating: selectedDriver.rating,
            driverLicense: selectedDriver.licenseNumber,
            vehiclePlate: selectedDriver.assignedVehiclePlate,
            vehicleModel: selectedDriver.vehicleModel,
            status: "DRIVER_ASSIGNED",
            timeline: updatedTimeline,
          };
        }
        return b;
      })
    );

    // 2. Set Driver to ASSIGNED
    setDrivers((prev) =>
      prev.map((d) => (d.id === driverId ? { ...d, status: "ASSIGNED" } : d))
    );

    // 3. Set Vehicle to ASSIGNED
    setVehicles((prev) =>
      prev.map((v) =>
        v.plateNumber === selectedDriver.assignedVehiclePlate ? { ...v, status: "ASSIGNED" } : v
      )
    );
  };

  const unassignDriver = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking || !booking.driverId) return;

    const oldDriverId = booking.driverId;
    const oldPlate = booking.vehiclePlate;

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            driverId: undefined,
            driverName: undefined,
            driverPhone: undefined,
            driverRating: undefined,
            driverLicense: undefined,
            status: "CONFIRMED",
          };
        }
        return b;
      })
    );

    setDrivers((prev) =>
      prev.map((d) => (d.id === oldDriverId ? { ...d, status: "AVAILABLE" } : d))
    );

    if (oldPlate) {
      setVehicles((prev) =>
        prev.map((v) => (v.plateNumber === oldPlate ? { ...v, status: "AVAILABLE" } : v))
      );
    }
  };

  const assignVehicle = (bookingId: string, vehicleId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking || booking.status === "COMPLETED" || booking.status === "CANCELLED") return;

    const selectedVehicle = vehicles.find((v) => v.id === vehicleId);
    if (!selectedVehicle || selectedVehicle.status === "MAINTENANCE") return;

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            vehicleId: selectedVehicle.id,
            vehiclePlate: selectedVehicle.plateNumber,
            vehicleModel: selectedVehicle.model,
          };
        }
        return b;
      })
    );

    setVehicles((prev) =>
      prev.map((v) => (v.id === vehicleId ? { ...v, status: "ASSIGNED" } : v))
    );
  };

  const unassignVehicle = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking || !booking.vehicleId) return;

    const oldVehicleId = booking.vehicleId;

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          return {
            ...b,
            vehicleId: undefined,
            vehiclePlate: undefined,
            vehicleModel: undefined,
          };
        }
        return b;
      })
    );

    setVehicles((prev) =>
      prev.map((v) => (v.id === oldVehicleId ? { ...v, status: "AVAILABLE" } : v))
    );
  };

  const updateBookingStatus = (bookingId: string, newStatus: BookingStatus) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    const nowTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    // Handle side-effects on Driver and Vehicle
    if (newStatus === "ON_TRIP") {
      if (booking.driverId) {
        setDrivers((prev) =>
          prev.map((d) => (d.id === booking.driverId ? { ...d, status: "ON_TRIP" } : d))
        );
      }
      if (booking.vehiclePlate) {
        setVehicles((prev) =>
          prev.map((v) => (v.plateNumber === booking.vehiclePlate ? { ...v, status: "ON_TRIP" } : v))
        );
      }
    } else if (newStatus === "COMPLETED") {
      if (booking.driverId) {
        setDrivers((prev) =>
          prev.map((d) =>
            d.id === booking.driverId
              ? { ...d, status: "AVAILABLE", tripsCompleted: d.tripsCompleted + 1, todayTrips: d.todayTrips + 1 }
              : d
          )
        );
      }
      if (booking.vehiclePlate) {
        setVehicles((prev) =>
          prev.map((v) =>
            v.plateNumber === booking.vehiclePlate
              ? { ...v, status: "AVAILABLE", todayTrips: v.todayTrips + 1 }
              : v
          )
        );
      }
    } else if (newStatus === "CANCELLED") {
      if (booking.driverId) {
        setDrivers((prev) =>
          prev.map((d) => (d.id === booking.driverId ? { ...d, status: "AVAILABLE" } : d))
        );
      }
      if (booking.vehiclePlate) {
        setVehicles((prev) =>
          prev.map((v) => (v.plateNumber === booking.vehiclePlate ? { ...v, status: "AVAILABLE" } : v))
        );
      }
    }

    const titleMap: Record<BookingStatus, string> = {
      NEW: "Booking Created",
      CONFIRMED: "Booking Confirmed",
      DRIVER_ASSIGNED: "Driver Assigned",
      DRIVER_ARRIVED: "Driver Arrived at Pickup",
      ON_TRIP: "Trip Started",
      COMPLETED: "Trip Completed & Settled",
      CANCELLED: "Booking Cancelled",
    };

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const updatedTimeline: TimelineEvent[] = [
            ...b.timeline.map((t) => ({ ...t, current: false })),
            {
              id: `TL-${Date.now()}`,
              timestamp: nowTime,
              title: titleMap[newStatus],
              description:
                newStatus === "COMPLETED"
                  ? "Arrived at destination safely. Payment settled."
                  : newStatus === "ON_TRIP"
                  ? "Chauffeur initiated meter and departure."
                  : undefined,
              completed: true,
              current: true,
            },
          ];

          return {
            ...b,
            status: newStatus,
            remaining: newStatus === "COMPLETED" ? 0 : b.remaining,
            paymentStatus: newStatus === "COMPLETED" ? "PAID" : b.paymentStatus,
            timeline: updatedTimeline,
          };
        }
        return b;
      })
    );
  };

  const cancelBooking = (bookingId: string, reason: string, notes?: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    if (booking.driverId) {
      setDrivers((prev) =>
        prev.map((d) => (d.id === booking.driverId ? { ...d, status: "AVAILABLE" } : d))
      );
    }
    if (booking.vehiclePlate) {
      setVehicles((prev) =>
        prev.map((v) => (v.plateNumber === booking.vehiclePlate ? { ...v, status: "AVAILABLE" } : v))
      );
    }

    const nowTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const updatedTimeline: TimelineEvent[] = [
            ...b.timeline.map((t) => ({ ...t, current: false })),
            {
              id: `TL-${Date.now()}`,
              timestamp: nowTime,
              title: "Booking Cancelled",
              description: `Reason: ${reason}${notes ? ` — ${notes}` : ""}`,
              completed: true,
              current: true,
            },
          ];

          return {
            ...b,
            status: "CANCELLED",
            cancellationReason: reason,
            cancellationNotes: notes,
            timeline: updatedTimeline,
          };
        }
        return b;
      })
    );
  };

  const recordPayment = (
    bookingId: string,
    amount: number,
    paymentMethod: PaymentMethod,
    referenceNo?: string,
    notes?: string
  ) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    const nowTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    const newAdvance = (booking.advance || 0) + amount;
    const newRemaining = Math.max(0, booking.fare - newAdvance);
    const newPaymentStatus: PaymentStatus =
      newRemaining === 0 ? "PAID" : newAdvance > 0 ? "PARTIAL" : "PENDING";

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const updatedTimeline: TimelineEvent[] = [
            ...b.timeline.map((t) => ({ ...t, current: false })),
            {
              id: `TL-${Date.now()}`,
              timestamp: nowTime,
              title: "Payment Recorded",
              description: `₹${amount.toLocaleString("en-IN")} received via ${paymentMethod}${
                referenceNo ? ` (Ref: ${referenceNo})` : ""
              }${notes ? ` — ${notes}` : ""}`,
              completed: true,
              current: true,
            },
          ];

          return {
            ...b,
            advance: newAdvance,
            remaining: newRemaining,
            paymentStatus: newPaymentStatus,
            paymentMethod: paymentMethod,
            timeline: updatedTimeline,
          };
        }
        return b;
      })
    );
  };

  const recordRefund = (
    bookingId: string,
    amount: number,
    reason: string,
    notes?: string
  ) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    const nowTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    const newAdvance = Math.max(0, (booking.advance || 0) - amount);
    const newRemaining = Math.max(0, booking.fare - newAdvance);

    setBookings((prev) =>
      prev.map((b) => {
        if (b.id === bookingId) {
          const updatedTimeline: TimelineEvent[] = [
            ...b.timeline.map((t) => ({ ...t, current: false })),
            {
              id: `TL-${Date.now()}`,
              timestamp: nowTime,
              title: "Payment Refunded",
              description: `₹${amount.toLocaleString("en-IN")} refunded. Reason: ${reason}${
                notes ? ` — ${notes}` : ""
              }`,
              completed: true,
              current: true,
            },
          ];

          return {
            ...b,
            advance: newAdvance,
            remaining: newRemaining,
            paymentStatus: "REFUNDED",
            timeline: updatedTimeline,
          };
        }
        return b;
      })
    );
  };

  // --- CUSTOMER METHODS ---
  const getCustomer = (id: string) => {
    return customers.find((c) => c.id.toLowerCase() === id.toLowerCase());
  };

  const getCustomerBookings = (customerId: string) => {
    return bookings.filter((b) => b.customerId.toLowerCase() === customerId.toLowerCase());
  };

  const createCustomer = (newCustomerData: Partial<Customer>): Customer => {
    const generatedId = `CUST-${100 + customers.length + 1}`;
    const dateStr = "08 Aug 2026";

    const fullCustomer: Customer = {
      id: generatedId,
      name: newCustomerData.name || "Unnamed Customer",
      phone: newCustomerData.phone || "+91 98765 00000",
      email: newCustomerData.email || "customer@example.com",
      type: newCustomerData.type || "retail",
      status: "ACTIVE",
      companyName: newCustomerData.type === "corporate" ? newCustomerData.companyName : undefined,
      gstin: newCustomerData.type === "corporate" ? newCustomerData.gstin : undefined,
      address: newCustomerData.address || "Patna, Bihar",
      city: newCustomerData.city || "Patna",
      totalTrips: 0,
      lifetimeSpend: "₹0",
      lastBookingDate: "Never",
      createdAt: dateStr,
      preferredContactMethod: newCustomerData.preferredContactMethod || "Phone",
      notes: newCustomerData.notes || "",
    };

    setCustomers((prev) => [fullCustomer, ...prev]);
    return fullCustomer;
  };

  const updateCustomer = (id: string, updatedFields: Partial<Customer>) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updatedFields } : c))
    );

    // Sync changes to customer name / phone on active bookings
    if (updatedFields.name || updatedFields.phone) {
      setBookings((prev) =>
        prev.map((b) =>
          b.customerId === id
            ? {
                ...b,
                customerName: updatedFields.name || b.customerName,
                customerPhone: updatedFields.phone || b.customerPhone,
              }
            : b
        )
      );
    }
  };

  // --- DRIVER METHODS ---
  const getDriver = (id: string) => {
    return drivers.find((d) => d.id.toLowerCase() === id.toLowerCase());
  };

  const getDriverBookings = (driverId: string) => {
    return bookings.filter((b) => b.driverId?.toLowerCase() === driverId.toLowerCase());
  };

  const createDriver = (newDriverData: Partial<Driver>): Driver => {
    const generatedId = `DRV-${100 + drivers.length + 1}`;
    const dateStr = "08 Aug 2026";

    const fullDriver: Driver = {
      id: generatedId,
      name: newDriverData.name || "New Chauffeur",
      phone: newDriverData.phone || "+91 98765 00000",
      email: newDriverData.email || `${newDriverData.name?.toLowerCase().replace(/\s+/g, ".") || "driver"}@patnacabs.in`,
      address: newDriverData.address || "Patna, Bihar",
      dob: newDriverData.dob || "01 Jan 1990",
      licenseNumber: newDriverData.licenseNumber || "BR-012024000101",
      licenseType: newDriverData.licenseType || "Commercial LMV",
      licenseExpiry: newDriverData.licenseExpiry || "15 Dec 2028",
      licenseStatus: "VALID",
      joiningDate: newDriverData.joiningDate || dateStr,
      emergencyContactName: newDriverData.emergencyContactName,
      emergencyContactPhone: newDriverData.emergencyContactPhone,
      rating: 5.0,
      tripsCompleted: 0,
      todayTrips: 0,
      cancellationRate: "0.0%",
      totalEarnings: "₹0",
      status: "AVAILABLE",
      assignedVehiclePlate: "Unassigned",
      vehicleModel: "Unassigned",
      experience: newDriverData.experience || "3 Yrs",
    };

    setDrivers((prev) => [fullDriver, ...prev]);
    return fullDriver;
  };

  const updateDriver = (id: string, updatedFields: Partial<Driver>) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updatedFields } : d))
    );

    // Sync driver name/phone to any existing bookings
    if (updatedFields.name || updatedFields.phone) {
      setBookings((prev) =>
        prev.map((b) =>
          b.driverId === id
            ? {
                ...b,
                driverName: updatedFields.name || b.driverName,
                driverPhone: updatedFields.phone || b.driverPhone,
              }
            : b
        )
      );
    }
  };

  const assignVehicleToDriver = (driverId: string, vehicleId: string) => {
    const driver = drivers.find((d) => d.id === driverId);
    const vehicle = vehicles.find((v) => v.id === vehicleId);
    if (!driver || !vehicle) return;

    // Unassign vehicle from any previously attached driver
    setDrivers((prev) =>
      prev.map((d) => {
        if (d.id === driverId) {
          return {
            ...d,
            assignedVehicleId: vehicle.id,
            assignedVehiclePlate: vehicle.plateNumber,
            vehicleModel: vehicle.model,
          };
        }
        if (d.assignedVehiclePlate === vehicle.plateNumber && d.id !== driverId) {
          return {
            ...d,
            assignedVehicleId: undefined,
            assignedVehiclePlate: "Unassigned",
            vehicleModel: "Unassigned",
          };
        }
        return d;
      })
    );

    // Update vehicle's assigned driver
    setVehicles((prev) =>
      prev.map((v) => {
        if (v.id === vehicleId) {
          return {
            ...v,
            assignedDriverId: driver.id,
            assignedDriverName: driver.name,
            assignedDriverPhone: driver.phone,
          };
        }
        if (v.assignedDriverId === driverId && v.id !== vehicleId) {
          return {
            ...v,
            assignedDriverId: undefined,
            assignedDriverName: undefined,
            assignedDriverPhone: undefined,
          };
        }
        return v;
      })
    );
  };

  const unassignVehicleFromDriver = (driverId: string) => {
    const driver = drivers.find((d) => d.id === driverId);
    if (!driver) return;

    const oldPlate = driver.assignedVehiclePlate;

    setDrivers((prev) =>
      prev.map((d) =>
        d.id === driverId
          ? {
              ...d,
              assignedVehicleId: undefined,
              assignedVehiclePlate: "Unassigned",
              vehicleModel: "Unassigned",
            }
          : d
      )
    );

    setVehicles((prev) =>
      prev.map((v) =>
        v.plateNumber === oldPlate
          ? {
              ...v,
              assignedDriverId: undefined,
              assignedDriverName: undefined,
              assignedDriverPhone: undefined,
            }
          : v
      )
    );
  };

  // --- VEHICLE METHODS ---
  const getVehicle = (id: string) => {
    return vehicles.find(
      (v) => v.id.toLowerCase() === id.toLowerCase() || v.plateNumber.toLowerCase() === id.toLowerCase()
    );
  };

  const getVehicleBookings = (vehiclePlateOrId: string) => {
    return bookings.filter(
      (b) =>
        b.vehicleId?.toLowerCase() === vehiclePlateOrId.toLowerCase() ||
        b.vehiclePlate?.toLowerCase() === vehiclePlateOrId.toLowerCase()
    );
  };

  const createVehicle = (newVehicleData: Partial<Vehicle>): Vehicle => {
    const generatedId = `VEH-${100 + vehicles.length + 1}`;

    const fullVehicle: Vehicle = {
      id: generatedId,
      plateNumber: newVehicleData.plateNumber || "BR01 XX 0000",
      model: newVehicleData.model || "Commercial Vehicle",
      category: newVehicleData.category || "Sedan",
      year: Number(newVehicleData.year) || 2024,
      seats: Number(newVehicleData.seats) || 4,
      luggageCapacity: Number(newVehicleData.luggageCapacity) || 2,
      hasAC: newVehicleData.hasAC !== undefined ? newVehicleData.hasAC : true,
      fuelType: newVehicleData.fuelType || "Diesel",
      color: newVehicleData.color || "White",
      status: "AVAILABLE",
      todayTrips: 0,
      fitnessExpiry: newVehicleData.fitnessExpiry || "15 Dec 2028",
      fitnessStatus: "VALID",
      insuranceExpiry: newVehicleData.insuranceExpiry || "15 Jan 2027",
      insuranceStatus: "VALID",
      permitExpiry: newVehicleData.permitExpiry || "10 Nov 2028",
      permitStatus: "VALID",
      pucExpiry: newVehicleData.pucExpiry || "18 Dec 2026",
      pucStatus: "VALID",
      maintenanceHistory: [],
    };

    setVehicles((prev) => [fullVehicle, ...prev]);
    return fullVehicle;
  };

  const updateVehicle = (id: string, updatedFields: Partial<Vehicle>) => {
    setVehicles((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...updatedFields } : v))
    );

    // Sync plate & model to active bookings
    if (updatedFields.plateNumber || updatedFields.model) {
      setBookings((prev) =>
        prev.map((b) =>
          b.vehicleId === id
            ? {
                ...b,
                vehiclePlate: updatedFields.plateNumber || b.vehiclePlate,
                vehicleModel: updatedFields.model || b.vehicleModel,
              }
            : b
        )
      );
    }
  };

  const assignDriverToVehicle = (vehicleId: string, driverId: string) => {
    assignVehicleToDriver(driverId, vehicleId);
  };

  const unassignDriverFromVehicle = (vehicleId: string) => {
    const vehicle = vehicles.find((v) => v.id === vehicleId);
    if (!vehicle || !vehicle.assignedDriverId) return;
    unassignVehicleFromDriver(vehicle.assignedDriverId);
  };

  const setVehicleMaintenance = (vehicleId: string, isMaintenance: boolean, reason?: string) => {
    const vehicle = vehicles.find((v) => v.id === vehicleId);
    if (!vehicle) return;

    if (isMaintenance) {
      const maintenanceEntry: MaintenanceRecord = {
        id: `MNT-${Date.now()}`,
        date: "08 Aug 2026",
        type: reason || "Workshop Service",
        cost: 3500,
        description: `Scheduled maintenance: ${reason || "Regular inspection"}`,
        provider: "Authorized Depot Workshop",
      };

      setVehicles((prev) =>
        prev.map((v) =>
          v.id === vehicleId
            ? {
                ...v,
                status: "MAINTENANCE",
                maintenanceHistory: [maintenanceEntry, ...v.maintenanceHistory],
              }
            : v
        )
      );
    } else {
      setVehicles((prev) =>
        prev.map((v) => (v.id === vehicleId ? { ...v, status: "AVAILABLE" } : v))
      );
    }
  };

  // Utilities
  const getAvailableDrivers = () => {
    return drivers.filter((d) => d.status === "AVAILABLE");
  };

  const getAvailableVehicles = () => {
    return vehicles.filter((v) => v.status === "AVAILABLE");
  };

  const getUnassignedBookings = () => {
    return bookings.filter(
      (b) => (b.status === "NEW" || b.status === "CONFIRMED") && !b.driverId
    );
  };

  const getUpcomingTrips = () => {
    return bookings
      .filter((b) => b.status !== "COMPLETED" && b.status !== "CANCELLED")
      .slice(0, 5);
  };

  const getFleetSummary = () => {
    const available = vehicles.filter((v) => v.status === "AVAILABLE").length;
    const onTrip = vehicles.filter((v) => v.status === "ON_TRIP" || v.status === "ASSIGNED").length;
    const maintenance = vehicles.filter((v) => v.status === "MAINTENANCE").length;
    return {
      available,
      onTrip,
      maintenance,
      total: vehicles.length,
    };
  };

  const getDriverSummary = () => {
    const available = drivers.filter((d) => d.status === "AVAILABLE").length;
    const onTrip = drivers.filter((d) => d.status === "ON_TRIP" || d.status === "ASSIGNED").length;
    const offDuty = drivers.filter((d) => d.status === "OFF_DUTY").length;
    return {
      available,
      onTrip,
      offDuty,
      total: drivers.length,
    };
  };

  const unassignedCount = getUnassignedBookings().length;
  const activeTripsCount = bookings.filter((b) => b.status === "ON_TRIP").length;
  const fleet = getFleetSummary();

  const todaysBookingsList = bookings.filter(
    (b) => b.pickupDate === "08 Aug 2026" || b.pickupDate.includes("08 Aug") || b.pickupDate === "Today"
  );

  const stats: DashboardStats = {
    todaysBookings: todaysBookingsList.length || 14,
    todaysRevenue: calculateRevenue(todaysBookingsList) || 28450,
    activeTrips: activeTripsCount,
    unassignedBookings: unassignedCount,
    availableVehicles: fleet.available,
    totalVehicles: fleet.total,
    pendingPayments: calculatePending(bookings),
  };

  return (
    <OperationsContext.Provider
      value={{
        bookings,
        drivers,
        vehicles,
        customers,
        currentCustomerId,
        setCurrentCustomerId,
        weeklyRevenue: mockWeeklyRevenue,
        statusBreakdown: mockStatusBreakdown,
        stats,
        lastUpdated,
        isRefreshing,
        resetDemoData,
        getBooking,
        createBooking,
        updateBooking,
        updateBookingStatus,
        assignDriver,
        unassignDriver,
        assignVehicle,
        unassignVehicle,
        cancelBooking,
        recordPayment,
        recordRefund,
        getCustomer,
        getCustomerBookings,
        createCustomer,
        updateCustomer,
        getDriver,
        getDriverBookings,
        createDriver,
        updateDriver,
        assignVehicleToDriver,
        unassignVehicleFromDriver,
        getVehicle,
        getVehicleBookings,
        createVehicle,
        updateVehicle,
        assignDriverToVehicle,
        unassignDriverFromVehicle,
        setVehicleMaintenance,
        refreshDashboard,
        getAvailableDrivers,
        getAvailableVehicles,
        getUnassignedBookings,
        getUpcomingTrips,
        getFleetSummary,
        getDriverSummary,
      }}
    >
      {children}
    </OperationsContext.Provider>
  );
}

export function useOperations() {
  const context = useContext(OperationsContext);
  if (!context) {
    throw new Error("useOperations must be used within an OperationsProvider");
  }
  return context;
}
