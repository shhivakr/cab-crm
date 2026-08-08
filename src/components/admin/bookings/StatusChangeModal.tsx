"use client";

import React from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Booking, BookingStatus } from "@/data/mockData";
import { AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

interface StatusChangeModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  targetStatus: BookingStatus | null;
  onConfirm: () => void;
}

export function StatusChangeModal({
  isOpen,
  onClose,
  booking,
  targetStatus,
  onConfirm,
}: StatusChangeModalProps) {
  if (!booking || !targetStatus) return null;

  const titles: Record<string, string> = {
    CONFIRMED: "Confirm Booking",
    DRIVER_ASSIGNED: "Assign Chauffeur",
    DRIVER_ARRIVED: "Confirm Driver Arrival",
    ON_TRIP: "Start Trip",
    COMPLETED: "Complete Trip & Settle Fare",
  };

  const descriptions: Record<string, string> = {
    CONFIRMED: "Verify reservation details and approve for fleet dispatch.",
    DRIVER_ASSIGNED: "Chauffeur and vehicle have been assigned to this trip.",
    DRIVER_ARRIVED: "Confirm that the vehicle has stationed at the customer pickup location.",
    ON_TRIP: "Passenger has boarded and trip is officially underway.",
    COMPLETED: "Trip completed safely. Mark remaining balance as settled and release driver.",
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={titles[targetStatus] || "Update Booking Status"}
      description={descriptions[targetStatus] || "Change trip lifecycle state"}
      size="md"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" onClick={onConfirm}>
            Confirm Status Change
          </Button>
        </>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Booking Reference:</span>
            <span className="font-mono font-bold text-slate-900">{booking.id}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Customer:</span>
            <span className="font-semibold text-slate-900">{booking.customerName}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Route:</span>
            <span className="font-medium text-slate-800">
              {booking.pickupLocation} → {booking.dropLocation}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-500">Trip Fare:</span>
            <span className="font-mono font-bold text-slate-900">
              ₹{booking.fare.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        {/* State Transition Visual */}
        <div className="flex items-center justify-center gap-3 p-3 rounded-lg border border-blue-100 bg-blue-50/50">
          <div className="text-center">
            <div className="text-[11px] text-slate-500 mb-1">Current State</div>
            <StatusBadge status={booking.status} size="sm" />
          </div>
          <ArrowRight className="w-4 h-4 text-blue-600 shrink-0 mt-3" />
          <div className="text-center">
            <div className="text-[11px] text-slate-500 mb-1">New State</div>
            <StatusBadge status={targetStatus} size="sm" />
          </div>
        </div>

        {targetStatus === "COMPLETED" && (
          <div className="p-3 rounded border border-emerald-200 bg-emerald-50 text-emerald-800 text-[11px] space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Automatic Settlement</span>
            </div>
            <p>
              Marking this trip as completed will set remaining balance (₹{booking.remaining}) to
              zero, mark payment status as PAID, and return chauffeur {booking.driverName || "driver"} to AVAILABLE duty.
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}
