"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Booking, TripType, VehicleCategory, PaymentMethod } from "@/data/mockData";

interface EditBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onSave: (id: string, updatedFields: Partial<Booking>) => void;
}

export function EditBookingModal({
  isOpen,
  onClose,
  booking,
  onSave,
}: EditBookingModalProps) {
  const [formData, setFormData] = useState<Partial<Booking>>({});

  useEffect(() => {
    if (booking) {
      setFormData({
        customerName: booking.customerName,
        customerPhone: booking.customerPhone,
        customerEmail: booking.customerEmail,
        pickupLocation: booking.pickupLocation,
        dropLocation: booking.dropLocation,
        pickupDate: booking.pickupDate,
        pickupTime: booking.pickupTime,
        tripType: booking.tripType,
        vehicleCategory: booking.vehicleCategory,
        passengers: booking.passengers,
        luggage: booking.luggage,
        fare: booking.fare,
        advance: booking.advance,
        paymentMethod: booking.paymentMethod,
        specialInstructions: booking.specialInstructions || "",
      });
    }
  }, [booking, isOpen]);

  if (!booking) return null;

  const handleChange = (key: keyof Booking, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(booking.id, formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Booking Details"
      description={`Trip Reference: ${booking.id}`}
      size="lg"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="sm" onClick={handleSave}>
            Save Changes
          </Button>
        </>
      }
    >
      <form onSubmit={handleSave} className="space-y-4 text-xs">
        {/* Customer Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Customer Name
            </label>
            <Input
              value={formData.customerName || ""}
              onChange={(e) => handleChange("customerName", e.target.value)}
              className="h-8 text-xs"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Customer Phone
            </label>
            <Input
              value={formData.customerPhone || ""}
              onChange={(e) => handleChange("customerPhone", e.target.value)}
              className="h-8 text-xs font-mono"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Customer Email
            </label>
            <Input
              type="email"
              value={formData.customerEmail || ""}
              onChange={(e) => handleChange("customerEmail", e.target.value)}
              className="h-8 text-xs"
            />
          </div>
        </div>

        {/* Route Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Pickup Location
            </label>
            <Input
              value={formData.pickupLocation || ""}
              onChange={(e) => handleChange("pickupLocation", e.target.value)}
              className="h-8 text-xs"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Drop Location
            </label>
            <Input
              value={formData.dropLocation || ""}
              onChange={(e) => handleChange("dropLocation", e.target.value)}
              className="h-8 text-xs"
              required
            />
          </div>
        </div>

        {/* Schedule & Category */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Pickup Date
            </label>
            <Input
              value={formData.pickupDate || ""}
              onChange={(e) => handleChange("pickupDate", e.target.value)}
              className="h-8 text-xs"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Pickup Time
            </label>
            <Input
              value={formData.pickupTime || ""}
              onChange={(e) => handleChange("pickupTime", e.target.value)}
              className="h-8 text-xs font-mono"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Trip Type
            </label>
            <Select
              value={formData.tripType || "Local"}
              onChange={(e) => handleChange("tripType", e.target.value as TripType)}
              className="h-8 text-xs"
            >
              <option value="Local">Local</option>
              <option value="Airport">Airport</option>
              <option value="Outstation">Outstation</option>
              <option value="Corporate">Corporate</option>
            </Select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Vehicle Class
            </label>
            <Select
              value={formData.vehicleCategory || "Sedan"}
              onChange={(e) => handleChange("vehicleCategory", e.target.value as VehicleCategory)}
              className="h-8 text-xs"
            >
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Innova">Innova</option>
              <option value="Tempo Traveller">Tempo Traveller</option>
            </Select>
          </div>
        </div>

        {/* Financials */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-md bg-slate-50 border border-slate-200">
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Total Fare (₹)
            </label>
            <Input
              type="number"
              value={formData.fare ?? ""}
              onChange={(e) => handleChange("fare", Number(e.target.value))}
              className="h-8 text-xs font-mono"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Advance Paid (₹)
            </label>
            <Input
              type="number"
              value={formData.advance ?? ""}
              onChange={(e) => handleChange("advance", Number(e.target.value))}
              className="h-8 text-xs font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Passengers
            </label>
            <Input
              type="number"
              value={formData.passengers ?? 1}
              onChange={(e) => handleChange("passengers", Number(e.target.value))}
              className="h-8 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-1">
              Payment Mode
            </label>
            <Select
              value={formData.paymentMethod || "Cash"}
              onChange={(e) => handleChange("paymentMethod", e.target.value as PaymentMethod)}
              className="h-8 text-xs"
            >
              <option value="Cash">Cash</option>
              <option value="UPI">UPI</option>
              <option value="Corporate Credit">Corporate Credit</option>
              <option value="Card">Card</option>
            </Select>
          </div>
        </div>

        {/* Special Instructions */}
        <div>
          <label className="block text-xs font-semibold text-slate-800 mb-1">
            Special Instructions / Driver Notes
          </label>
          <textarea
            value={formData.specialInstructions || ""}
            onChange={(e) => handleChange("specialInstructions", e.target.value)}
            rows={2}
            className="w-full text-xs rounded-md border border-slate-300 bg-white p-2 text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none resize-none"
            placeholder="e.g. Flight details, child seat requirement, AC instructions..."
          />
        </div>
      </form>
    </Modal>
  );
}
