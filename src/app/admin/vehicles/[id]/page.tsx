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
  Car,
  Phone,
  ShieldCheck,
  Fuel,
  Calendar,
  Wrench,
  CheckCircle,
  AlertTriangle,
  UserCheck,
  Edit2,
  Clock,
  Compass,
  ArrowRight,
  Link as LinkIcon,
  ShieldAlert,
  FileText,
  Plus,
} from "lucide-react";
import { useOperations } from "@/context/OperationsContext";
import { Vehicle, VehicleCategory, VehicleStatus } from "@/data/mockData";

export default function VehicleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const vehicleId = params.id as string;

  const {
    getVehicle,
    getVehicleBookings,
    updateVehicle,
    drivers,
    assignDriverToVehicle,
    unassignDriverFromVehicle,
    setVehicleMaintenance,
  } = useOperations();

  const vehicle = getVehicle(vehicleId);
  const vehicleBookings = vehicle ? getVehicleBookings(vehicle.plateNumber) : [];

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAssignDriverModalOpen, setIsAssignDriverModalOpen] = useState(false);
  const [isMaintenanceModalOpen, setIsMaintenanceModalOpen] = useState(false);
  const [targetDriverId, setTargetDriverId] = useState<string>("");
  const [maintenanceReason, setMaintenanceReason] = useState<string>("Regular Periodic Service");

  // Edit Form State
  const [formData, setFormData] = useState({
    plateNumber: vehicle?.plateNumber || "",
    model: vehicle?.model || "",
    category: vehicle?.category || "Sedan",
    year: vehicle?.year || 2023,
    seats: vehicle?.seats || 4,
    luggageCapacity: vehicle?.luggageCapacity || 2,
    hasAC: vehicle?.hasAC !== undefined ? vehicle.hasAC : true,
    fuelType: vehicle?.fuelType || "Diesel",
    color: vehicle?.color || "White",
    fitnessExpiry: vehicle?.fitnessExpiry || "",
    insuranceExpiry: vehicle?.insuranceExpiry || "",
    permitExpiry: vehicle?.permitExpiry || "",
    pucExpiry: vehicle?.pucExpiry || "",
    status: vehicle?.status || "AVAILABLE",
  });

  if (!vehicle) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Vehicle Asset File"
          description="Vehicle record not found in fleet management database."
          breadcrumbs={[
            { label: "Admin CRM", href: "/admin" },
            { label: "Vehicles", href: "/admin/vehicles" },
            { label: vehicleId },
          ]}
        />
        <Card className="p-8 text-center">
          <div className="text-base font-semibold text-slate-900">
            Vehicle Asset {vehicleId} not found.
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Please check the plate number or return to the fleet inventory.
          </p>
          <Link href="/admin/vehicles" className="inline-block mt-4">
            <Button variant="outline" size="sm">
              Back to Fleet Directory
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const assignedDriverObj = drivers.find(
    (d) => d.id === vehicle.assignedDriverId || d.name === vehicle.assignedDriverName
  );

  const handleOpenEdit = () => {
    setFormData({
      plateNumber: vehicle.plateNumber,
      model: vehicle.model,
      category: vehicle.category,
      year: vehicle.year,
      seats: vehicle.seats,
      luggageCapacity: vehicle.luggageCapacity,
      hasAC: vehicle.hasAC,
      fuelType: vehicle.fuelType,
      color: vehicle.color,
      fitnessExpiry: vehicle.fitnessExpiry,
      insuranceExpiry: vehicle.insuranceExpiry,
      permitExpiry: vehicle.permitExpiry,
      pucExpiry: vehicle.pucExpiry,
      status: vehicle.status,
    });
    setIsEditModalOpen(true);
  };

  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    updateVehicle(vehicle.id, {
      plateNumber: formData.plateNumber.toUpperCase(),
      model: formData.model,
      category: formData.category as VehicleCategory,
      year: Number(formData.year),
      seats: Number(formData.seats),
      luggageCapacity: Number(formData.luggageCapacity),
      hasAC: formData.hasAC,
      fuelType: formData.fuelType,
      color: formData.color,
      fitnessExpiry: formData.fitnessExpiry,
      insuranceExpiry: formData.insuranceExpiry,
      permitExpiry: formData.permitExpiry,
      pucExpiry: formData.pucExpiry,
      status: formData.status as VehicleStatus,
    });
    setIsEditModalOpen(false);
  };

  const handleOpenAssignDriver = () => {
    setTargetDriverId(assignedDriverObj ? assignedDriverObj.id : drivers[0]?.id || "");
    setIsAssignDriverModalOpen(true);
  };

  const handleConfirmAssignDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetDriverId) return;

    assignDriverToVehicle(vehicle.id, targetDriverId);
    setIsAssignDriverModalOpen(false);
  };

  const handleOpenMaintenance = () => {
    setMaintenanceReason(vehicle.status === "MAINTENANCE" ? "" : "Regular Periodic Service");
    setIsMaintenanceModalOpen(true);
  };

  const handleConfirmMaintenance = (e: React.FormEvent) => {
    e.preventDefault();
    const isEnteringMaintenance = vehicle.status !== "MAINTENANCE";
    setVehicleMaintenance(vehicle.id, isEnteringMaintenance, maintenanceReason);
    setIsMaintenanceModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title={`${vehicle.model} (${vehicle.plateNumber})`}
        description={`Commercial Vehicle File · ID: ${vehicle.id} · Manufacturing Year ${vehicle.year}`}
        breadcrumbs={[
          { label: "Admin CRM", href: "/admin" },
          { label: "Vehicles", href: "/admin/vehicles" },
          { label: vehicle.plateNumber },
        ]}
        badge={
          <div className="flex items-center gap-2">
            <StatusBadge status={vehicle.status} />
            <Badge variant="neutral">{vehicle.category}</Badge>
          </div>
        }
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant={vehicle.status === "MAINTENANCE" ? "primary" : "outline"}
              size="sm"
              leftIcon={<Wrench className="w-3.5 h-3.5" />}
              onClick={handleOpenMaintenance}
            >
              {vehicle.status === "MAINTENANCE" ? "Return to Service" : "Send to Maintenance"}
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Edit2 className="w-3.5 h-3.5" />}
              onClick={handleOpenEdit}
            >
              Edit Vehicle Record
            </Button>
          </div>
        }
      />

      {/* 4 Summary Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-brand-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Today's Duty</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{vehicle.todayTrips}</div>
          <div className="text-xs text-slate-700 mt-1">Trips completed today</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-emerald-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Assigned Chauffeur</div>
          <div className="text-base font-bold text-slate-900 mt-1 truncate">
            {vehicle.assignedDriverName || "Unassigned"}
          </div>
          <div className="text-xs text-slate-700 mt-1 font-mono">{vehicle.assignedDriverPhone || "No active driver"}</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-purple-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Passenger Capacity</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{vehicle.seats} Seats</div>
          <div className="text-xs text-slate-700 mt-1">{vehicle.luggageCapacity} Large Bags · AC</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-amber-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Fitness Certificate</div>
          <div className="text-base font-bold font-mono text-slate-900 mt-1">{vehicle.fitnessExpiry}</div>
          <div className="text-xs text-slate-700 mt-1">
            {vehicle.fitnessStatus === "EXPIRING_SOON" ? (
              <span className="text-amber-800 font-semibold">Expiring Soon (Alert)</span>
            ) : (
              <span className="text-emerald-800 font-semibold">Valid & Verified</span>
            )}
          </div>
        </Card>
      </div>

      {/* Specifications & Compliance Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Vehicle Specifications */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Car className="w-4 h-4 text-brand-600" />
              Technical Specs
            </h3>
            <span className="font-mono text-xs text-slate-500">{vehicle.id}</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-700 block font-semibold">Make & Model</span>
              <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                {vehicle.model} ({vehicle.year})
              </span>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Commercial Yellow Plate</span>
              <div className="font-mono font-bold text-brand-700 text-sm bg-brand-50 px-2.5 py-1 rounded border border-brand-200 inline-block mt-0.5">
                {vehicle.plateNumber}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
              <div>
                <span className="text-slate-700 block font-semibold">Category</span>
                <Badge variant="neutral" size="sm" className="mt-0.5">
                  {vehicle.category}
                </Badge>
              </div>
              <div>
                <span className="text-slate-700 block font-semibold">Body Color</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{vehicle.color}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-700 block font-semibold">Fuel System</span>
                <span className="font-semibold text-slate-800 mt-0.5 block">{vehicle.fuelType}</span>
              </div>
              <div>
                <span className="text-slate-700 block font-semibold">Air Conditioning</span>
                <span className="text-emerald-700 font-semibold mt-0.5 block">High-Capacity AC</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Assigned Chauffeur Card */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-600" />
              Chauffeur Roster
            </h3>
            {assignedDriverObj && (
              <Badge variant={assignedDriverObj.status === "ON_TRIP" ? "primary" : "success"} size="sm">
                {assignedDriverObj.status}
              </Badge>
            )}
          </div>

          {assignedDriverObj ? (
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-700 block font-semibold">Assigned Chauffeur</span>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {assignedDriverObj.name}
                </div>
              </div>

              <div>
                <span className="text-slate-700 block font-semibold">Mobile Number</span>
                <a
                  href={`tel:${assignedDriverObj.phone}`}
                  className="font-mono font-bold text-brand-700 hover:underline flex items-center gap-1.5 mt-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-brand-600" />
                  {assignedDriverObj.phone}
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                <div>
                  <span className="text-slate-700 block font-semibold">Commercial License</span>
                  <div className="font-mono font-semibold text-slate-800 mt-0.5">
                    {assignedDriverObj.licenseNumber}
                  </div>
                </div>
                <div>
                  <span className="text-slate-700 block font-semibold">Rating</span>
                  <div className="font-bold text-amber-700 mt-0.5">
                    ★ {assignedDriverObj.rating.toFixed(1)} / 5.0
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex gap-2">
                <Link href={`/admin/drivers/${assignedDriverObj.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    View Driver Profile
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-brand-600"
                  onClick={handleOpenAssignDriver}
                >
                  Reassign
                </Button>
              </div>
            </div>
          ) : (
            <div className="p-6 text-center space-y-3">
              <div className="text-slate-500 text-xs">No chauffeur currently assigned to this vehicle.</div>
              <Button
                variant="primary"
                size="sm"
                className="text-xs"
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                onClick={handleOpenAssignDriver}
              >
                Assign Chauffeur
              </Button>
            </div>
          )}
        </Card>

        {/* Regulatory Compliance & Expiries */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-purple-600" />
              Compliance Records
            </h3>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="p-2.5 bg-slate-50 rounded border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-900 block">Fitness Certificate</span>
                <span className="font-mono text-slate-500 text-[11px]">Exp: {vehicle.fitnessExpiry}</span>
              </div>
              <Badge variant={vehicle.fitnessStatus === "EXPIRING_SOON" ? "warning" : "success"} size="sm">
                {vehicle.fitnessStatus}
              </Badge>
            </div>

            <div className="p-2.5 bg-slate-50 rounded border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-900 block">Commercial Insurance</span>
                <span className="font-mono text-slate-500 text-[11px]">Exp: {vehicle.insuranceExpiry}</span>
              </div>
              <Badge variant={vehicle.insuranceStatus === "EXPIRING_SOON" ? "warning" : "success"} size="sm">
                {vehicle.insuranceStatus}
              </Badge>
            </div>

            <div className="p-2.5 bg-slate-50 rounded border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-900 block">All-India Taxi Permit</span>
                <span className="font-mono text-slate-500 text-[11px]">Exp: {vehicle.permitExpiry}</span>
              </div>
              <Badge variant={vehicle.permitStatus === "EXPIRING_SOON" ? "warning" : "success"} size="sm">
                {vehicle.permitStatus}
              </Badge>
            </div>

            <div className="p-2.5 bg-slate-50 rounded border border-slate-200 flex items-center justify-between">
              <div>
                <span className="font-semibold text-slate-900 block">PUC Emission Test</span>
                <span className="font-mono text-slate-500 text-[11px]">Exp: {vehicle.pucExpiry}</span>
              </div>
              <Badge variant={vehicle.pucStatus === "EXPIRING_SOON" ? "warning" : "success"} size="sm">
                {vehicle.pucStatus}
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Maintenance History Log */}
      <Card className="p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-rose-600" />
              Maintenance & Workshop History
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Service records, mechanical repairs, and parts replacement audit.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={handleOpenMaintenance}
          >
            Log Workshop Entry
          </Button>
        </div>

        <TableContainer>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Record ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Service Type</TableHead>
                <TableHead>Description / Scope</TableHead>
                <TableHead>Authorized Workshop</TableHead>
                <TableHead className="text-right">Cost (₹)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicle.maintenanceHistory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6 text-slate-500 text-xs">
                    No previous maintenance records logged for this vehicle.
                  </TableCell>
                </TableRow>
              ) : (
                vehicle.maintenanceHistory.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="font-mono text-xs font-semibold text-slate-900">
                      {m.id}
                    </TableCell>
                    <TableCell className="text-xs text-slate-700 font-mono">
                      {m.date}
                    </TableCell>
                    <TableCell className="text-xs font-bold text-slate-900">
                      {m.type}
                    </TableCell>
                    <TableCell className="text-xs text-slate-700">
                      {m.description}
                    </TableCell>
                    <TableCell className="text-xs text-slate-600">
                      {m.provider}
                    </TableCell>
                    <TableCell className="text-right font-mono font-bold text-slate-900 text-xs">
                      ₹{m.cost.toLocaleString("en-IN")}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Connected Trip History */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-600" />
            Trips Operated by Vehicle ({vehicleBookings.length} Trips)
          </h3>
          <span className="text-xs text-slate-500">
            Real-time linked trips for {vehicle.plateNumber}
          </span>
        </div>

        <TableContainer>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Pickup Date & Time</TableHead>
                <TableHead>Passenger / Account</TableHead>
                <TableHead>Route (From → To)</TableHead>
                <TableHead>Chauffeur</TableHead>
                <TableHead>Fare</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicleBookings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-slate-500 text-xs">
                    No active or historical trips registered for this vehicle.
                  </TableCell>
                </TableRow>
              ) : (
                vehicleBookings.map((b) => (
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

                    <TableCell className="text-xs font-semibold text-slate-800">
                      {b.driverName || "Unassigned"}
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

      {/* Edit Vehicle Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={`Edit Vehicle: ${vehicle.plateNumber}`}
        size="lg"
      >
        <form onSubmit={handleSaveVehicle} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Registration Plate *
              </label>
              <Input
                required
                value={formData.plateNumber}
                onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Vehicle Model *
              </label>
              <Input
                required
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category
              </label>
              <Select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value as VehicleCategory })
                }
                options={[
                  { value: "Sedan", label: "Sedan" },
                  { value: "SUV", label: "SUV" },
                  { value: "Innova", label: "Innova" },
                  { value: "Tempo Traveller", label: "Tempo Traveller" },
                  { value: "Premium", label: "Premium" },
                ]}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Year
              </label>
              <Input
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Operational Status
              </label>
              <Select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as VehicleStatus })}
                options={[
                  { value: "AVAILABLE", label: "Available" },
                  { value: "ASSIGNED", label: "Assigned" },
                  { value: "ON_TRIP", label: "On Trip" },
                  { value: "MAINTENANCE", label: "Maintenance" },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fitness Expiry
              </label>
              <Input
                value={formData.fitnessExpiry}
                onChange={(e) => setFormData({ ...formData, fitnessExpiry: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Insurance Expiry
              </label>
              <Input
                value={formData.insuranceExpiry}
                onChange={(e) => setFormData({ ...formData, insuranceExpiry: e.target.value })}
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

      {/* Assign Chauffeur Modal */}
      <Modal
        isOpen={isAssignDriverModalOpen}
        onClose={() => setIsAssignDriverModalOpen(false)}
        title={`Assign Chauffeur to ${vehicle.plateNumber}`}
        size="md"
      >
        <form onSubmit={handleConfirmAssignDriver} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs">
            <div className="font-semibold text-slate-900">{vehicle.plateNumber} · {vehicle.model}</div>
            <div className="text-slate-500 mt-0.5">Currently assigned to: {vehicle.assignedDriverName || "Unassigned"}</div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Select Chauffeur *
            </label>
            <Select
              value={targetDriverId}
              onChange={(e) => setTargetDriverId(e.target.value)}
              options={drivers.map((d) => ({
                value: d.id,
                label: `${d.name} (${d.phone}) [Rating: ${d.rating.toFixed(1)}] - ${d.status}`,
              }))}
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-200">
            {vehicle.assignedDriverName && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-rose-600 border-rose-200 hover:bg-rose-50"
                onClick={() => {
                  unassignDriverFromVehicle(vehicle.id);
                  setIsAssignDriverModalOpen(false);
                }}
              >
                Unassign Chauffeur
              </Button>
            )}
            <div className="flex gap-2 ml-auto">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAssignDriverModalOpen(false)}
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

      {/* Maintenance Toggle Modal */}
      <Modal
        isOpen={isMaintenanceModalOpen}
        onClose={() => setIsMaintenanceModalOpen(false)}
        title={
          vehicle.status === "MAINTENANCE"
            ? `Return ${vehicle.plateNumber} to Active Fleet`
            : `Send ${vehicle.plateNumber} to Workshop Maintenance`
        }
        size="md"
      >
        <form onSubmit={handleConfirmMaintenance} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs">
            <div className="font-semibold text-slate-900">{vehicle.plateNumber} · {vehicle.model}</div>
            <div className="text-slate-500 mt-0.5">Current Status: {vehicle.status}</div>
          </div>

          {vehicle.status === "MAINTENANCE" ? (
            <div className="text-xs text-slate-700 space-y-2">
              <p>
                This action will mark the vehicle as <strong>AVAILABLE</strong> in the fleet repository, ready for upcoming trip allocations.
              </p>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Maintenance Reason / Work Scope *
              </label>
              <Select
                value={maintenanceReason}
                onChange={(e) => setMaintenanceReason(e.target.value)}
                options={[
                  { value: "Regular Periodic Service (10,000 km)", label: "Regular Periodic Service (10,000 km)" },
                  { value: "Brake Pad & Disk Replacement", label: "Brake Pad & Disk Replacement" },
                  { value: "AC Servicing & Gas Refill", label: "AC Servicing & Gas Refill" },
                  { value: "Clutch Plate / Transmission Tuning", label: "Clutch Plate / Transmission Tuning" },
                  { value: "Tire Replacement & Alignment", label: "Tire Replacement & Alignment" },
                  { value: "Commercial RTO Inspection Preparation", label: "Commercial RTO Inspection Preparation" },
                ]}
              />
            </div>
          )}

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsMaintenanceModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant={vehicle.status === "MAINTENANCE" ? "primary" : "danger"}
              size="sm"
            >
              {vehicle.status === "MAINTENANCE" ? "Return to Service" : "Confirm Maintenance"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
