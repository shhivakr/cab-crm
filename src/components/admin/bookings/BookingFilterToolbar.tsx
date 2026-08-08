"use client";

import React from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { Search, X, Filter } from "lucide-react";
import { Driver, Vehicle } from "@/data/mockData";

export interface BookingFilterState {
  search: string;
  status: string;
  tripType: string;
  dateFilter: string;
  driverId: string;
  vehiclePlate: string;
}

interface BookingFilterToolbarProps {
  filters: BookingFilterState;
  onFilterChange: (key: keyof BookingFilterState, value: string) => void;
  onResetFilters: () => void;
  drivers: Driver[];
  vehicles: Vehicle[];
  totalCount: number;
  filteredCount: number;
}

export function BookingFilterToolbar({
  filters,
  onFilterChange,
  onResetFilters,
  drivers,
  vehicles,
  totalCount,
  filteredCount,
}: BookingFilterToolbarProps) {
  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.status !== "ALL" ||
    filters.tripType !== "ALL" ||
    filters.dateFilter !== "ALL" ||
    filters.driverId !== "ALL" ||
    filters.vehiclePlate !== "ALL";

  return (
    <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-xs space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-center">
        {/* Search Input (4 cols on lg) */}
        <div className="lg:col-span-4">
          <Input
            placeholder="Search booking ID, customer or phone..."
            value={filters.search}
            onChange={(e) => onFilterChange("search", e.target.value)}
            leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            className="h-9 text-xs"
          />
        </div>

        {/* Status Filter (2 cols on lg) */}
        <div className="lg:col-span-2">
          <Select
            value={filters.status}
            onChange={(e) => onFilterChange("status", e.target.value)}
            className="h-9 text-xs"
          >
            <option value="ALL">All Statuses</option>
            <option value="NEW">New</option>
            <option value="CONFIRMED">Confirmed</option>
            <option value="DRIVER_ASSIGNED">Driver Assigned</option>
            <option value="DRIVER_ARRIVED">Driver Arrived</option>
            <option value="ON_TRIP">On Trip</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </Select>
        </div>

        {/* Trip Type Filter (2 cols on lg) */}
        <div className="lg:col-span-2">
          <Select
            value={filters.tripType}
            onChange={(e) => onFilterChange("tripType", e.target.value)}
            className="h-9 text-xs"
          >
            <option value="ALL">All Trip Types</option>
            <option value="Local">Local</option>
            <option value="Airport">Airport</option>
            <option value="Outstation">Outstation</option>
            <option value="Corporate">Corporate</option>
          </Select>
        </div>

        {/* Date Filter (2 cols on lg) */}
        <div className="lg:col-span-2">
          <Select
            value={filters.dateFilter}
            onChange={(e) => onFilterChange("dateFilter", e.target.value)}
            className="h-9 text-xs"
          >
            <option value="ALL">All Dates</option>
            <option value="TODAY">Today (08 Aug)</option>
            <option value="TOMORROW">Tomorrow (09 Aug)</option>
            <option value="WEEK">This Week</option>
          </Select>
        </div>

        {/* Driver Filter (2 cols on lg) */}
        <div className="lg:col-span-2">
          <Select
            value={filters.driverId}
            onChange={(e) => onFilterChange("driverId", e.target.value)}
            className="h-9 text-xs"
          >
            <option value="ALL">All Drivers</option>
            {drivers.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Filter Stats & Reset Action */}
      <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span>
            Showing <strong className="text-slate-900 font-mono">{filteredCount}</strong> of{" "}
            <span className="font-mono">{totalCount}</span> total bookings
          </span>
          {hasActiveFilters && (
            <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 font-medium text-[11px]">
              Filters Active
            </span>
          )}
        </div>

        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-rose-600 font-medium transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
