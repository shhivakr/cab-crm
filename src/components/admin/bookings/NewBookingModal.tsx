"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { useOperations } from "@/context/OperationsContext";
import { TripType, VehicleCategory, PaymentMethod, CustomerType } from "@/data/mockData";
import { PlusCircle, Calculator } from "lucide-react";

interface NewBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NewBookingModal({ isOpen, onClose }: NewBookingModalProps) {
  const router = useRouter();
  const { createBooking } = useOperations();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("+91 ");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerType, setCustomerType] = useState<CustomerType>("retail");
  const [pickupLocation, setPickupLocation] = useState("Patna Airport");
  const [dropLocation, setDropLocation] = useState("Boring Road");
  const [pickupDate, setPickupDate] = useState("08 Aug 2026");
  const [pickupTime, setPickupTime] = useState("10:00 AM");
  const [tripType, setTripType] = useState<TripType>("Local");
  const [vehicleCategory, setVehicleCategory] = useState<VehicleCategory>("Sedan");
  const [passengers, setPassengers] = useState(2);
  const [luggage, setLuggage] = useState(2);
  const [estimatedDistance, setEstimatedDistance] = useState("12.0 km");
  const [estimatedDuration, setEstimatedDuration] = useState("30 min");
  const [fare, setFare] = useState(1200);
  const [advance, setAdvance] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("Cash");
  const [specialInstructions, setSpecialInstructions] = useState("");

  const handleTripTypeChange = (type: TripType) => {
    setTripType(type);
    if (type === "Airport") {
      setPickupLocation("Patna Airport");
      setDropLocation("Boring Road");
      setFare(1200);
      setEstimatedDistance("12.4 km");
      setEstimatedDuration("32 min");
    } else if (type === "Outstation") {
      setPickupLocation("Patna");
      setDropLocation("Gaya");
      setFare(2800);
      setEstimatedDistance("104.0 km");
      setEstimatedDuration("2 hr 45 min");
    } else if (type === "Corporate") {
      setPickupLocation("Hotel Maurya Patna");
      setDropLocation("Patna Airport");
      setFare(1400);
      setEstimatedDistance("8.5 km");
      setEstimatedDuration("25 min");
    } else {
      setPickupLocation("Boring Road");
      setDropLocation("Patna Junction");
      setFare(550);
      setEstimatedDistance("5.2 km");
      setEstimatedDuration("18 min");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createBooking({
      customerName,
      customerPhone,
      customerEmail: customerEmail || `${customerName.toLowerCase().replace(/\s+/g, ".")}@example.com`,
      customerType,
      pickupLocation,
      dropLocation,
      pickupDate,
      pickupTime,
      tripType,
      vehicleCategory,
      passengers,
      luggage,
      estimatedDistance,
      estimatedDuration,
      fare,
      advance,
      paymentMethod,
      specialInstructions,
    });

    onClose();
    router.push(`/admin/bookings/${created.id}`);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Trip Reservation"
      description="Register dispatch trip manually in central operations roster"
      size="lg"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleSubmit}
            leftIcon={<PlusCircle className="w-3.5 h-3.5" />}
          >
            Create & Open Operations Sheet
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4 text-xs">
        {/* Customer Information */}
        <div>
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            1. Passenger & Customer Info
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-800 mb-1">
                Passenger Name <span className="text-rose-500">*</span>
              </label>
              <Input
                placeholder="e.g. Ramesh Chandra"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="h-8 text-xs"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                Phone <span className="text-rose-500">*</span>
              </label>
              <Input
                placeholder="+91 98765 00000"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="h-8 text-xs font-mono"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Type</label>
              <Select
                value={customerType}
                onChange={(e) => setCustomerType(e.target.value as CustomerType)}
                className="h-8 text-xs"
              >
                <option value="retail">Retail</option>
                <option value="corporate">Corporate</option>
              </Select>
            </div>
          </div>
        </div>

        {/* Route Details */}
        <div>
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            2. Route & Category
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 mb-2.5">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Trip Type</label>
              <Select
                value={tripType}
                onChange={(e) => handleTripTypeChange(e.target.value as TripType)}
                className="h-8 text-xs"
              >
                <option value="Local">Local</option>
                <option value="Airport">Airport</option>
                <option value="Outstation">Outstation</option>
                <option value="Corporate">Corporate</option>
              </Select>
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Vehicle Class</label>
              <Select
                value={vehicleCategory}
                onChange={(e) => setVehicleCategory(e.target.value as VehicleCategory)}
                className="h-8 text-xs"
              >
                <option value="Sedan">Sedan (Dzire / Etios)</option>
                <option value="SUV">SUV (Ertiga / Carens)</option>
                <option value="Innova">Innova Crysta</option>
                <option value="Tempo Traveller">Tempo Traveller</option>
              </Select>
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Pickup Date</label>
              <Input
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="h-8 text-xs"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Pickup Time</label>
              <Input
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="h-8 text-xs font-mono"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                Pickup Location <span className="text-rose-500">*</span>
              </label>
              <Input
                placeholder="e.g. Patna Airport Terminal 1"
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="h-8 text-xs"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                Drop Location <span className="text-rose-500">*</span>
              </label>
              <Input
                placeholder="e.g. Boring Road Crossing"
                value={dropLocation}
                onChange={(e) => setDropLocation(e.target.value)}
                className="h-8 text-xs"
                required
              />
            </div>
          </div>
        </div>

        {/* Capacity & Financials */}
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            3. Pricing & Passenger Load
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Total Fare (₹)</label>
              <Input
                type="number"
                value={fare}
                onChange={(e) => setFare(Number(e.target.value))}
                className="h-8 text-xs font-mono font-bold"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Advance Received (₹)</label>
              <Input
                type="number"
                value={advance}
                onChange={(e) => setAdvance(Number(e.target.value))}
                className="h-8 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Payment Mode</label>
              <Select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                className="h-8 text-xs"
              >
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Corporate Credit">Corporate Credit</option>
                <option value="Card">Card</option>
              </Select>
            </div>
            <div>
              <label className="block font-semibold text-slate-800 mb-1">Passengers / Bags</label>
              <div className="grid grid-cols-2 gap-1">
                <Input
                  type="number"
                  value={passengers}
                  onChange={(e) => setPassengers(Number(e.target.value))}
                  className="h-8 text-xs"
                  placeholder="Pax"
                />
                <Input
                  type="number"
                  value={luggage}
                  onChange={(e) => setLuggage(Number(e.target.value))}
                  className="h-8 text-xs"
                  placeholder="Bags"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Special Instructions */}
        <div>
          <label className="block font-semibold text-slate-800 mb-1">
            Special Instructions / Dispatch Notes
          </label>
          <textarea
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            placeholder="e.g. Flight 6E-204, VIP guest, luggage assistance..."
            rows={2}
            className="w-full text-xs rounded-md border border-slate-300 bg-white p-2 text-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none resize-none"
          />
        </div>
      </form>
    </Modal>
  );
}
