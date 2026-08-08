"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Booking, Driver } from "@/data/mockData";
import { Star, UserCheck } from "lucide-react";

interface AssignDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  drivers: Driver[];
  onConfirm: (driverId: string) => void;
}

export function AssignDriverModal({
  isOpen,
  onClose,
  booking,
  drivers,
  onConfirm,
}: AssignDriverModalProps) {
  const [selectedDriverId, setSelectedDriverId] = useState<string>("");

  useEffect(() => {
    if (drivers.length > 0) {
      // If current booking already has a driver, select it or default to first available
      if (booking?.driverId) {
        setSelectedDriverId(booking.driverId);
      } else {
        const firstAvail = drivers.find((d) => d.status === "AVAILABLE");
        setSelectedDriverId(firstAvail ? firstAvail.id : drivers[0].id);
      }
    }
  }, [booking, drivers, isOpen]);

  if (!booking) return null;

  const handleConfirm = () => {
    if (!selectedDriverId) return;
    onConfirm(selectedDriverId);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={booking.driverId ? "Reassign Chauffeur" : "Assign Chauffeur"}
      description={`Trip ${booking.id} • ${booking.customerName} (${booking.pickupLocation} → ${booking.dropLocation})`}
      size="md"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={!selectedDriverId}
            onClick={handleConfirm}
          >
            Confirm Chauffeur
          </Button>
        </>
      }
    >
      <div className="space-y-4 text-xs">
        <div className="p-3 rounded-md bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="flex justify-between">
            <span className="text-slate-500">Requested Class:</span>
            <span className="font-semibold text-slate-900">{booking.vehicleCategory}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Schedule:</span>
            <span className="font-medium text-slate-900">
              {booking.pickupDate} at {booking.pickupTime}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Trip Fare:</span>
            <span className="font-mono font-bold text-slate-900">
              ₹{booking.fare.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-800 mb-2">
            Select Chauffeur ({drivers.length} registered)
          </label>

          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {drivers.map((driver) => {
              const isSelected = selectedDriverId === driver.id;
              const isAvailable = driver.status === "AVAILABLE";
              const isCurrent = booking.driverId === driver.id;

              return (
                <div
                  key={driver.id}
                  onClick={() => setSelectedDriverId(driver.id)}
                  className={`p-3 rounded-lg border text-xs cursor-pointer transition-all flex items-center justify-between ${
                    isSelected
                      ? "border-blue-600 bg-blue-50/40 ring-1 ring-blue-500"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="driverSelect"
                      checked={isSelected}
                      onChange={() => setSelectedDriverId(driver.id)}
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900">{driver.name}</span>
                        {isCurrent ? (
                          <Badge variant="info" size="sm">Current Driver</Badge>
                        ) : isAvailable ? (
                          <Badge variant="success" size="sm">Available</Badge>
                        ) : (
                          <Badge variant="neutral" size="sm">{driver.status}</Badge>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                        Plate: {driver.assignedVehiclePlate} ({driver.vehicleModel}) · {driver.phone}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 font-semibold text-amber-700 font-mono">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{driver.rating.toFixed(1)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
}
