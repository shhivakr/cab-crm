"use client";

import React, { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useOperations } from "@/context/OperationsContext";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Booking, BookingStatus } from "@/data/mockData";
import { BookingFilterToolbar, BookingFilterState } from "@/components/admin/bookings/BookingFilterToolbar";
import { BookingsTable } from "@/components/admin/bookings/BookingsTable";
import { NewBookingModal } from "@/components/admin/bookings/NewBookingModal";
import { EditBookingModal } from "@/components/admin/bookings/EditBookingModal";
import { AssignDriverModal } from "@/components/admin/bookings/AssignDriverModal";
import { StatusChangeModal } from "@/components/admin/bookings/StatusChangeModal";
import { CancelBookingModal } from "@/components/admin/bookings/CancelBookingModal";
import { PlusCircle, SearchX, ChevronLeft, ChevronRight } from "lucide-react";

function BookingsContent() {
  const searchParams = useSearchParams();
  const shouldOpenCreate = searchParams?.get("create") === "true";

  const {
    bookings,
    drivers,
    vehicles,
    assignDriver,
    updateBooking,
    updateBookingStatus,
    cancelBooking,
  } = useOperations();

  // Filter State
  const [filters, setFilters] = useState<BookingFilterState>({
    search: "",
    status: "ALL",
    tripType: "ALL",
    dateFilter: "ALL",
    driverId: "ALL",
    vehiclePlate: "ALL",
  });

  // Pagination State
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  // Modal States
  const [isNewModalOpen, setIsNewModalOpen] = useState<boolean>(shouldOpenCreate);
  const [selectedBookingForEdit, setSelectedBookingForEdit] = useState<Booking | null>(null);
  const [selectedBookingForDriver, setSelectedBookingForDriver] = useState<Booking | null>(null);
  const [statusChangeData, setStatusChangeData] = useState<{
    booking: Booking | null;
    targetStatus: BookingStatus | null;
  }>({ booking: null, targetStatus: null });
  const [selectedBookingForCancel, setSelectedBookingForCancel] = useState<Booking | null>(null);

  const handleFilterChange = (key: keyof BookingFilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({
      search: "",
      status: "ALL",
      tripType: "ALL",
      dateFilter: "ALL",
      driverId: "ALL",
      vehiclePlate: "ALL",
    });
    setCurrentPage(1);
  };

  // Filter Logic
  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      // Search
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesId = b.id.toLowerCase().includes(query);
        const matchesName = b.customerName.toLowerCase().includes(query);
        const matchesPhone = b.customerPhone.includes(query);
        const matchesRoute =
          b.pickupLocation.toLowerCase().includes(query) ||
          b.dropLocation.toLowerCase().includes(query);
        if (!matchesId && !matchesName && !matchesPhone && !matchesRoute) return false;
      }

      // Status
      if (filters.status !== "ALL" && b.status !== filters.status) {
        return false;
      }

      // Trip Type
      if (filters.tripType !== "ALL" && b.tripType !== filters.tripType) {
        return false;
      }

      // Date Filter
      if (filters.dateFilter === "TODAY" && !b.pickupDate.includes("08 Aug")) {
        return false;
      }
      if (filters.dateFilter === "TOMORROW" && !b.pickupDate.includes("09 Aug")) {
        return false;
      }

      // Driver
      if (filters.driverId !== "ALL" && b.driverId !== filters.driverId) {
        return false;
      }

      return true;
    });
  }, [bookings, filters]);

  // Paginated Slices
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage) || 1;
  const paginatedBookings = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredBookings.slice(start, start + itemsPerPage);
  }, [filteredBookings, currentPage, itemsPerPage]);

  return (
    <div className="space-y-4">
      {/* Top Header */}
      <PageHeader
        title="Bookings"
        description="Manage scheduled, active and completed trip reservations across your fleet."
        actions={
          <Button
            variant="primary"
            size="sm"
            onClick={() => setIsNewModalOpen(true)}
            leftIcon={<PlusCircle className="w-4 h-4" />}
          >
            New Booking
          </Button>
        }
      />

      {/* Filter Toolbar */}
      <BookingFilterToolbar
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        drivers={drivers}
        vehicles={vehicles}
        totalCount={bookings.length}
        filteredCount={filteredBookings.length}
      />

      {/* Bookings Table / Empty State */}
      {paginatedBookings.length === 0 ? (
        <Card className="p-12 text-center flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <SearchX className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-slate-800 text-sm">No bookings matched your criteria</div>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Try adjusting your search terms or clearing active filters to view all trips.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={handleResetFilters} className="mt-2 text-xs">
            Clear Active Filters
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          <BookingsTable
            bookings={paginatedBookings}
            onOpenEdit={(b) => setSelectedBookingForEdit(b)}
            onOpenAssignDriver={(b) => setSelectedBookingForDriver(b)}
            onOpenStatusChange={(b, targetStatus) =>
              setStatusChangeData({ booking: b, targetStatus })
            }
            onOpenCancel={(b) => setSelectedBookingForCancel(b)}
          />

          {/* Pagination Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-white rounded-lg border border-slate-200 text-xs text-slate-600">
            <div>
              Showing <span className="font-mono font-semibold text-slate-900">{(currentPage - 1) * itemsPerPage + 1}</span> to{" "}
              <span className="font-mono font-semibold text-slate-900">
                {Math.min(currentPage * itemsPerPage, filteredBookings.length)}
              </span>{" "}
              of <span className="font-mono font-semibold text-slate-900">{filteredBookings.length}</span> trips
            </div>

            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                className="h-8 px-2 text-xs"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="sr-only sm:not-sr-only sm:ml-1">Prev</span>
              </Button>

              <div className="flex items-center gap-1 px-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
                  .map((pageNum, idx, arr) => {
                    const prevPage = arr[idx - 1];
                    const hasGap = prevPage && pageNum - prevPage > 1;

                    return (
                      <React.Fragment key={pageNum}>
                        {hasGap && <span className="px-1 text-slate-400">…</span>}
                        <button
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-7 h-7 rounded text-xs font-mono font-medium transition-colors cursor-pointer ${
                            currentPage === pageNum
                              ? "bg-slate-900 text-white font-bold"
                              : "text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          {pageNum}
                        </button>
                      </React.Fragment>
                    );
                  })}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="h-8 px-2 text-xs"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              >
                <span className="sr-only sm:not-sr-only sm:mr-1">Next</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <NewBookingModal
        isOpen={isNewModalOpen}
        onClose={() => setIsNewModalOpen(false)}
      />

      <EditBookingModal
        isOpen={Boolean(selectedBookingForEdit)}
        booking={selectedBookingForEdit}
        onClose={() => setSelectedBookingForEdit(null)}
        onSave={(id, updated) => updateBooking(id, updated)}
      />

      <AssignDriverModal
        isOpen={Boolean(selectedBookingForDriver)}
        booking={selectedBookingForDriver}
        drivers={drivers}
        onClose={() => setSelectedBookingForDriver(null)}
        onConfirm={(driverId) => {
          if (selectedBookingForDriver) {
            assignDriver(selectedBookingForDriver.id, driverId);
          }
        }}
      />

      <StatusChangeModal
        isOpen={Boolean(statusChangeData.booking && statusChangeData.targetStatus)}
        booking={statusChangeData.booking}
        targetStatus={statusChangeData.targetStatus}
        onClose={() => setStatusChangeData({ booking: null, targetStatus: null })}
        onConfirm={() => {
          if (statusChangeData.booking && statusChangeData.targetStatus) {
            updateBookingStatus(statusChangeData.booking.id, statusChangeData.targetStatus);
            setStatusChangeData({ booking: null, targetStatus: null });
          }
        }}
      />

      <CancelBookingModal
        isOpen={Boolean(selectedBookingForCancel)}
        booking={selectedBookingForCancel}
        onClose={() => setSelectedBookingForCancel(null)}
        onConfirm={(reason, notes) => {
          if (selectedBookingForCancel) {
            cancelBooking(selectedBookingForCancel.id, reason, notes);
          }
        }}
      />
    </div>
  );
}

export default function BookingsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-slate-500">Loading Bookings...</div>}>
      <BookingsContent />
    </Suspense>
  );
}
