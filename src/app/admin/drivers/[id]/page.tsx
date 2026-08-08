"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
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
  UserCheck,
  Phone,
  Mail,
  MapPin,
  Car,
  ShieldCheck,
  Star,
  Calendar,
  CreditCard,
  Edit2,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Clock,
  Compass,
  ArrowRight,
  Link as LinkIcon,
  Plus,
} from "lucide-react";
import { useOperations } from "@/context/OperationsContext";
import { Driver, DriverStatus } from "@/data/mockData";

export default function DriverDetailPage() {
  const params = useParams();
  const router = useRouter();
  const driverId = params.id as string;

  const {
    getDriver,
    getDriverBookings,
    updateDriver,
    vehicles,
    assignVehicleToDriver,
    unassignVehicleFromDriver,
  } = useOperations();

  const driver = getDriver(driverId);
  const driverBookings = getDriverBookings(driverId);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAssignVehicleModalOpen, setIsAssignVehicleModalOpen] = useState(false);
  const [targetVehicleId, setTargetVehicleId] = useState<string>("");

  // Edit Form State
  const [formData, setFormData] = useState({
    name: driver?.name || "",
    phone: driver?.phone || "",
    email: driver?.email || "",
    address: driver?.address || "",
    dob: driver?.dob || "",
    licenseNumber: driver?.licenseNumber || "",
    licenseType: driver?.licenseType || "Commercial LMV",
    licenseExpiry: driver?.licenseExpiry || "",
    emergencyContactName: driver?.emergencyContactName || "",
    emergencyContactPhone: driver?.emergencyContactPhone || "",
    experience: driver?.experience || "",
    status: driver?.status || "AVAILABLE",
  });

  if (!driver) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Chauffeur Profile"
          description="Driver record not found in dispatch system."
          breadcrumbs={[
            { label: "Admin CRM", href: "/admin" },
            { label: "Drivers", href: "/admin/drivers" },
            { label: driverId },
          ]}
        />
        <Card className="p-8 text-center">
          <div className="text-base font-semibold text-slate-900">
            Chauffeur ID {driverId} not found.
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Please check the roster or return to the driver directory.
          </p>
          <Link href="/admin/drivers" className="inline-block mt-4">
            <Button variant="outline" size="sm">
              Back to Driver Directory
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  // Find linked vehicle specs
  const assignedVehicleObj = vehicles.find(
    (v) => v.plateNumber === driver.assignedVehiclePlate
  );

  const handleOpenEdit = () => {
    setFormData({
      name: driver.name,
      phone: driver.phone,
      email: driver.email,
      address: driver.address,
      dob: driver.dob,
      licenseNumber: driver.licenseNumber,
      licenseType: driver.licenseType,
      licenseExpiry: driver.licenseExpiry,
      emergencyContactName: driver.emergencyContactName || "",
      emergencyContactPhone: driver.emergencyContactPhone || "",
      experience: driver.experience,
      status: driver.status,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveDriver = (e: React.FormEvent) => {
    e.preventDefault();
    updateDriver(driver.id, {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      dob: formData.dob,
      licenseNumber: formData.licenseNumber,
      licenseType: formData.licenseType as any,
      licenseExpiry: formData.licenseExpiry,
      emergencyContactName: formData.emergencyContactName,
      emergencyContactPhone: formData.emergencyContactPhone,
      experience: formData.experience,
      status: formData.status as DriverStatus,
    });
    setIsEditModalOpen(false);
  };

  const handleOpenAssignVehicle = () => {
    setTargetVehicleId(assignedVehicleObj ? assignedVehicleObj.id : vehicles[0]?.id || "");
    setIsAssignVehicleModalOpen(true);
  };

  const handleConfirmAssignVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetVehicleId) return;

    assignVehicleToDriver(driver.id, targetVehicleId);
    setIsAssignVehicleModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title={driver.name}
        description={`Commercial Chauffeur · ID: ${driver.id} · Enrolled ${driver.joiningDate}`}
        breadcrumbs={[
          { label: "Admin CRM", href: "/admin" },
          { label: "Drivers", href: "/admin/drivers" },
          { label: driver.id },
        ]}
        badge={
          <div className="flex items-center gap-2">
            <StatusBadge status={driver.status} />
            <Badge variant="warning" className="flex items-center gap-1 font-mono font-bold">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
              {driver.rating.toFixed(1)} Rating
            </Badge>
          </div>
        }
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<LinkIcon className="w-3.5 h-3.5" />}
              onClick={handleOpenAssignVehicle}
            >
              Change Vehicle
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Edit2 className="w-3.5 h-3.5" />}
              onClick={handleOpenEdit}
            >
              Edit Chauffeur Profile
            </Button>
          </div>
        }
      />

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-brand-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Today's Trips</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{driver.todayTrips}</div>
          <div className="text-xs text-slate-700 mt-1">Trips completed today</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-emerald-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Lifetime Trips</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{driver.tripsCompleted}</div>
          <div className="text-xs text-slate-700 mt-1">{driver.experience} road experience</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-purple-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Cumulative Payout</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{driver.totalEarnings}</div>
          <div className="text-xs text-slate-700 mt-1">Chauffeur net earnings</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-amber-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Cancellation Rate</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{driver.cancellationRate}</div>
          <div className="text-xs text-slate-700 mt-1">Excellent reliability</div>
        </Card>
      </div>

      {/* Driver Details & Vehicle Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal & License Information */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-600" />
              Chauffeur Credentials
            </h3>
            <span className="font-mono text-xs text-slate-500">{driver.id}</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-700 block font-semibold">Full Legal Name</span>
              <span className="font-bold text-slate-900 text-sm">{driver.name}</span>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Direct Mobile Number</span>
              <a
                href={`tel:${driver.phone}`}
                className="font-mono font-bold text-brand-700 hover:underline flex items-center gap-1.5 mt-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-brand-600" />
                {driver.phone}
              </a>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Commercial License Number</span>
              <div className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 inline-block mt-0.5">
                {driver.licenseNumber}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-700 block font-semibold">License Category</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{driver.licenseType}</span>
              </div>
              <div>
                <span className="text-slate-700 block font-semibold">License Expiry</span>
                <div className="mt-0.5">
                  {driver.licenseStatus === "EXPIRING_SOON" ? (
                    <Badge variant="warning" size="sm">
                      Exp: {driver.licenseExpiry}
                    </Badge>
                  ) : (
                    <span className="text-slate-800 font-medium">{driver.licenseExpiry}</span>
                  )}
                </div>
              </div>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Date of Birth</span>
              <span className="text-slate-800 mt-0.5 block">{driver.dob}</span>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Residential Address</span>
              <div className="text-slate-700 mt-0.5 bg-slate-50 p-2 rounded border border-slate-200">
                {driver.address}
              </div>
            </div>
          </div>
        </Card>

        {/* Assigned Vehicle Card */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Car className="w-4 h-4 text-emerald-600" />
              Assigned Vehicle
            </h3>
            {assignedVehicleObj && (
              <Badge variant={assignedVehicleObj.status === "MAINTENANCE" ? "danger" : "success"} size="sm">
                {assignedVehicleObj.status}
              </Badge>
            )}
          </div>

          {assignedVehicleObj ? (
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-700 block font-semibold">Vehicle Model</span>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {assignedVehicleObj.model} ({assignedVehicleObj.year})
                </div>
              </div>

              <div>
                <span className="text-slate-700 block font-semibold">Registration Plate</span>
                <div className="font-mono font-bold text-brand-700 text-sm bg-brand-50 px-2.5 py-1 rounded border border-brand-200 inline-block mt-0.5">
                  {assignedVehicleObj.plateNumber}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                <div>
                  <span className="text-slate-700 block font-semibold">Category</span>
                  <Badge variant="neutral" size="sm" className="mt-0.5">
                    {assignedVehicleObj.category}
                  </Badge>
                </div>
                <div>
                  <span className="text-slate-700 block font-semibold">Seating Capacity</span>
                  <span className="font-semibold text-slate-800 mt-0.5 block">{assignedVehicleObj.seats} Passengers</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-700 block font-semibold">Fuel Type</span>
                  <span className="font-semibold text-slate-800 mt-0.5 block">{assignedVehicleObj.fuelType}</span>
                </div>
                <div>
                  <span className="text-slate-700 block font-semibold">Air Conditioning</span>
                  <span className="text-emerald-700 font-semibold mt-0.5 block">AC Equipped</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex gap-2">
                <Link href={`/admin/vehicles/${assignedVehicleObj.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    View Vehicle Record
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-brand-600"
                  onClick={handleOpenAssignVehicle}
                >
                  Change
                </Button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center space-y-3">
              <div className="text-slate-500 text-xs">No fleet vehicle currently assigned to this driver.</div>
              <Button
                variant="primary"
                size="sm"
                className="text-xs"
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                onClick={handleOpenAssignVehicle}
              >
                Assign Vehicle
              </Button>
            </div>
          )}
        </Card>

        {/* Emergency Contact & Operational Health */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-4 h-4 text-purple-600" />
              Safety & Emergency
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-700 block font-semibold">Emergency Contact Person</span>
              <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                {driver.emergencyContactName || "Not Recorded"}
              </span>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Emergency Contact Phone</span>
              <a
                href={`tel:${driver.emergencyContactPhone}`}
                className="font-mono font-bold text-rose-700 hover:underline flex items-center gap-1.5 mt-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-rose-600" />
                {driver.emergencyContactPhone || "N/A"}
              </a>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-slate-700 block font-semibold">Chauffeur Rating Breakdown</span>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center text-amber-500">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                </div>
                <span className="font-mono font-bold text-slate-900 text-sm">{driver.rating.toFixed(1)} / 5.0</span>
              </div>
              <span className="text-[11px] text-slate-500 block mt-0.5">
                Based on {driver.tripsCompleted} customer reviews
              </span>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-2">
              <a href={`tel:${driver.phone}`} className="block">
                <Button
                  variant="outline"
                  className="w-full justify-start text-xs"
                  leftIcon={<Phone className="w-3.5 h-3.5 text-slate-600" />}
                >
                  Direct Call ({driver.phone})
                </Button>
              </a>
            </div>
          </div>
        </Card>
      </div>

      {/* Connected Trip History */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-600" />
            Trips Dispatched to Chauffeur ({driverBookings.length} Trips)
          </h3>
          <span className="text-xs text-slate-500">
            Real-time linked trips for this chauffeur
          </span>
        </div>

        <TableContainer>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Pickup Date & Time</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Route (From → To)</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Fare</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Trip Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {driverBookings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-slate-500 text-xs">
                    No active or historical trips assigned to this chauffeur.
                  </TableCell>
                </TableRow>
              ) : (
                driverBookings.map((b) => (
                  <TableRow key={b.id}>
                    <TableCell className="font-mono text-xs font-semibold text-slate-900">
                      <Link
                        href={`/admin/bookings/${b.id}`}
                        className="text-brand-600 hover:underline font-bold"
                      >
                        {b.id}
                      </Link>
                    </TableCell>

                    <TableCell className="text-xs">
                      <div className="font-semibold text-slate-900">{b.pickupDate}</div>
                      <div className="text-slate-500 font-mono text-[11px]">{b.pickupTime}</div>
                    </TableCell>

                    <TableCell className="text-xs">
                      <div className="font-semibold text-slate-900">{b.customerName}</div>
                      <div className="text-slate-500 font-mono text-[11px]">{b.customerPhone}</div>
                    </TableCell>

                    <TableCell className="text-xs">
                      <div className="font-semibold text-slate-900">
                        {b.pickupLocation} → {b.dropLocation}
                      </div>
                      <div className="text-slate-500 text-[11px]">
                        {b.estimatedDistance} · {b.tripType}
                      </div>
                    </TableCell>

                    <TableCell className="text-xs font-mono font-semibold text-slate-800">
                      {b.vehiclePlate || "N/A"}
                    </TableCell>

                    <TableCell className="text-xs font-bold text-slate-900 font-mono">
                      ₹{b.fare.toLocaleString("en-IN")}
                    </TableCell>

                    <TableCell className="text-xs">
                      <Badge
                        variant={
                          b.paymentStatus === "PAID"
                            ? "success"
                            : b.paymentStatus === "PARTIAL"
                            ? "warning"
                            : "neutral"
                        }
                        size="sm"
                      >
                        {b.paymentStatus}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-xs">
                      <Badge
                        variant={
                          b.status === "COMPLETED"
                            ? "success"
                            : b.status === "ON_TRIP"
                            ? "primary"
                            : b.status === "CANCELLED"
                            ? "danger"
                            : "warning"
                        }
                        size="sm"
                      >
                        {b.status}
                      </Badge>
                    </TableCell>

                    <TableCell className="text-right">
                      <Link href={`/admin/bookings/${b.id}`}>
                        <Button variant="outline" size="sm" className="h-7 text-xs">
                          Trip Sheet
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </div>

      {/* Edit Chauffeur Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={`Edit Chauffeur: ${driver.id}`}
        size="lg"
      >
        <form onSubmit={handleSaveDriver} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name *
              </label>
              <Input
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number *
              </label>
              <Input
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Commercial License No *
              </label>
              <Input
                required
                value={formData.licenseNumber}
                onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                License Type
              </label>
              <Select
                value={formData.licenseType}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    licenseType: e.target.value as any,
                  })
                }
                options={[
                  { value: "Commercial LMV", label: "Commercial LMV" },
                  { value: "Commercial HMV", label: "Commercial HMV" },
                  { value: "Commercial PSV", label: "Commercial PSV" },
                ]}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                License Expiry
              </label>
              <Input
                value={formData.licenseExpiry}
                onChange={(e) => setFormData({ ...formData, licenseExpiry: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Driving Experience
              </label>
              <Input
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Duty Status
              </label>
              <Select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as DriverStatus })}
                options={[
                  { value: "AVAILABLE", label: "Available" },
                  { value: "ASSIGNED", label: "Assigned" },
                  { value: "ON_TRIP", label: "On Trip" },
                  { value: "OFF_DUTY", label: "Off Duty" },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Residential Address
            </label>
            <Input
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Emergency Contact Name
              </label>
              <Input
                value={formData.emergencyContactName}
                onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Emergency Contact Phone
              </label>
              <Input
                value={formData.emergencyContactPhone}
                onChange={(e) => setFormData({ ...formData, emergencyContactPhone: e.target.value })}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsEditModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Modal>

      {/* Assign Vehicle Modal */}
      <Modal
        isOpen={isAssignVehicleModalOpen}
        onClose={() => setIsAssignVehicleModalOpen(false)}
        title={`Assign Fleet Vehicle to ${driver.name}`}
        size="md"
      >
        <form onSubmit={handleConfirmAssignVehicle} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs">
            <div className="font-semibold text-slate-900">{driver.name} ({driver.id})</div>
            <div className="text-slate-500 mt-0.5">Currently assigned to: {driver.assignedVehiclePlate}</div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Fleet Vehicle *
            </label>
            <Select
              value={targetVehicleId}
              onChange={(e) => setTargetVehicleId(e.target.value)}
              options={vehicles.map((v) => ({
                value: v.id,
                label: `${v.plateNumber} · ${v.model} (${v.category} - ${v.seats} Seats) [${v.status}]`,
              }))}
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-200">
            {driver.assignedVehiclePlate !== "Unassigned" && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-rose-600 border-rose-200 hover:bg-rose-50"
                onClick={() => {
                  unassignVehicleFromDriver(driver.id);
                  setIsAssignVehicleModalOpen(false);
                }}
              >
                Unassign Vehicle
              </Button>
            )}
            <div className="flex gap-2 ml-auto">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAssignVehicleModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save Assignment
              </Button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
