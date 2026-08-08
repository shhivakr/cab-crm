"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import {
  TableContainer,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import {
  AlertCircle,
  UserCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Car,
  Star,
  User,
} from "lucide-react";
import { Booking, Driver } from "@/data/mockData";

export function DispatchAttentionSection() {
  const { getUnassignedBookings, getAvailableDrivers, assignDriver } = useOperations();
  const unassignedBookings = getUnassignedBookings();
  const availableDrivers = getAvailableDrivers();

  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [selectedDriverId, setSelectedDriverId] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenAssignModal = (booking: Booking) => {
    setSelectedBooking(booking);
    if (availableDrivers.length > 0) {
      setSelectedDriverId(availableDrivers[0].id);
    } else {
      setSelectedDriverId("");
    }
    setIsModalOpen(true);
  };

  const handleConfirmAssignment = () => {
    if (!selectedBooking || !selectedDriverId) return;
    assignDriver(selectedBooking.id, selectedDriverId);
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  return (
    <>
      <Card className="border-amber-200/80 bg-white shadow-xs">
        <CardHeader className="pb-3 border-b border-amber-100 flex flex-row items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <CardTitle className="text-base text-slate-900">Dispatch Attention</CardTitle>
                <Badge variant={unassignedBookings.length > 0 ? "warning" : "success"} size="sm">
                  {unassignedBookings.length} {unassignedBookings.length === 1 ? "Booking" : "Bookings"}
                </Badge>
              </div>
              <CardDescription className="text-xs">
                Bookings requiring immediate vehicle & chauffeur assignment
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {unassignedBookings.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500 flex flex-col items-center justify-center gap-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              <span className="font-semibold text-slate-800 text-sm">
                All active bookings have been assigned
              </span>
              <p className="text-slate-500">
                No unallocated trips currently in the central dispatch queue.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <TableContainer className="border-none shadow-none rounded-none">
                  <Table>
                    <TableHeader className="bg-slate-50/80">
                      <TableRow>
                        <TableHead>Booking ID</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Route</TableHead>
                        <TableHead>Pickup Time</TableHead>
                        <TableHead>Vehicle Class</TableHead>
                        <TableHead>Fare</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {unassignedBookings.map((booking) => (
                        <TableRow key={booking.id} className="hover:bg-amber-50/20">
                          <TableCell className="font-mono font-bold text-xs text-slate-900">
                            <Link
                              href={`/admin/bookings/${booking.id}`}
                              className="hover:text-blue-600 hover:underline"
                            >
                              {booking.id}
                            </Link>
                          </TableCell>
                          <TableCell className="text-xs">
                            <div className="font-semibold text-slate-900">{booking.customerName}</div>
                            <div className="text-slate-500 font-mono text-[11px]">
                              {booking.customerPhone}
                            </div>
                          </TableCell>
                          <TableCell className="text-xs text-slate-800 font-medium">
                            {booking.pickupLocation} → {booking.dropLocation}
                          </TableCell>
                          <TableCell className="text-xs text-slate-600 font-mono whitespace-nowrap">
                            {booking.pickupTime}
                          </TableCell>
                          <TableCell className="text-xs font-semibold text-slate-800">
                            {booking.vehicleCategory}
                          </TableCell>
                          <TableCell className="text-xs font-bold text-slate-900 font-mono">
                            ₹{booking.fare.toLocaleString("en-IN")}
                          </TableCell>
                          <TableCell>
                            <StatusBadge status="PENDING" size="sm" />
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="accent"
                              size="sm"
                              onClick={() => handleOpenAssignModal(booking)}
                              leftIcon={<UserCheck className="w-3.5 h-3.5" />}
                              className="h-7 text-xs"
                            >
                              Assign Driver
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </div>

              {/* Mobile Cards View */}
              <div className="divide-y divide-slate-100 md:hidden">
                {unassignedBookings.map((booking) => (
                  <div key={booking.id} className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-xs text-slate-900">{booking.id}</span>
                      <StatusBadge status="PENDING" size="sm" />
                    </div>
                    <div className="text-xs space-y-0.5">
                      <div className="font-semibold text-slate-900">{booking.customerName}</div>
                      <div className="text-slate-600 font-medium">
                        {booking.pickupLocation} → {booking.dropLocation}
                      </div>
                      <div className="text-slate-500 flex items-center justify-between pt-1">
                        <span>Time: {booking.pickupTime}</span>
                        <span className="font-mono font-bold text-slate-900">
                          ₹{booking.fare.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                    <div className="pt-2 flex items-center justify-between">
                      <Badge variant="neutral" size="sm">
                        {booking.vehicleCategory}
                      </Badge>
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={() => handleOpenAssignModal(booking)}
                        leftIcon={<UserCheck className="w-3.5 h-3.5" />}
                      >
                        Assign Driver
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Driver Assignment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Assign Driver"
        description={
          selectedBooking
            ? `Trip ${selectedBooking.id} • ${selectedBooking.customerName} (${selectedBooking.pickupLocation} → ${selectedBooking.dropLocation})`
            : "Select an available chauffeur from the depot roster"
        }
        size="md"
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={!selectedDriverId || availableDrivers.length === 0}
              onClick={handleConfirmAssignment}
            >
              Confirm Assignment
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="p-3 rounded-md bg-slate-50 border border-slate-200 text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-500">Required Category:</span>
              <span className="font-semibold text-slate-900">{selectedBooking?.vehicleCategory}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Pickup Schedule:</span>
              <span className="font-medium text-slate-900">
                {selectedBooking?.pickupDate} at {selectedBooking?.pickupTime}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Trip Fare:</span>
              <span className="font-mono font-bold text-slate-900">
                ₹{selectedBooking?.fare.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-800 mb-2">
              Available Chauffeurs ({availableDrivers.length} on duty)
            </label>

            {availableDrivers.length === 0 ? (
              <div className="p-4 rounded-md border border-rose-200 bg-rose-50 text-rose-700 text-xs">
                No drivers currently available in depot. Please recall an off-duty chauffeur.
              </div>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                {availableDrivers.map((driver) => {
                  const isSelected = selectedDriverId === driver.id;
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
                            <Badge variant="success" size="sm">Available</Badge>
                          </div>
                          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                            Plate: {driver.assignedVehiclePlate} ({driver.vehicleModel})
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
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
