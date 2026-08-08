"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { Booking } from "@/data/mockData";
import { AlertTriangle } from "lucide-react";

interface CancelBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onConfirm: (reason: string, notes?: string) => void;
}

const CANCELLATION_REASONS = [
  "Customer Request",
  "Driver Unavailable",
  "Vehicle Unavailable",
  "Operational Issue",
  "Flight Delayed / Cancelled",
  "Duplicate Reservation",
  "Other",
];

export function CancelBookingModal({
  isOpen,
  onClose,
  booking,
  onConfirm,
}: CancelBookingModalProps) {
  const [reason, setReason] = useState(CANCELLATION_REASONS[0]);
  const [notes, setNotes] = useState("");

  if (!booking) return null;

  const handleConfirm = () => {
    onConfirm(reason, notes);
    setNotes("");
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Cancel Trip Reservation"
      description={`Trip ${booking.id} • ${booking.customerName}`}
      size="md"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button variant="danger" size="sm" onClick={handleConfirm}>
            Confirm Cancellation
          </Button>
        </>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="p-3 rounded-lg border border-rose-200 bg-rose-50 text-rose-800 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <div className="font-bold">Cancellation Action</div>
            <p className="text-rose-700">
              Cancelling this reservation will immediately release assigned chauffeur{" "}
              <strong>{booking.driverName || "driver"}</strong> and vehicle back to available fleet.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-800 mb-1.5">
            Cancellation Reason <span className="text-rose-500">*</span>
          </label>
          <Select
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="h-9 text-xs"
          >
            {CANCELLATION_REASONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-800 mb-1.5">
            Dispatch Operational Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add relevant notes regarding refund, customer conversation, or delay..."
            rows={3}
            className="w-full text-xs rounded-md border border-slate-300 bg-white p-2.5 text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none resize-none"
          />
        </div>
      </div>
    </Modal>
  );
}
