"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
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
  Car,
  Plus,
  Search,
  ShieldCheck,
  Fuel,
  Calendar,
  Wrench,
  CheckCircle,
  AlertTriangle,
  UserCheck,
  Edit2,
  ArrowRight,
  Clock,
  Link as LinkIcon,
  ShieldAlert,
} from "lucide-react";
import { useOperations } from "@/context/OperationsContext";
import { Vehicle, VehicleCategory, VehicleStatus } from "@/data/mockData";

export default function AdminVehiclesPage() {
  const {
    vehicles,
    drivers,
    createVehicle,
    updateVehicle,
    assignDriverToVehicle,
    unassignDriverFromVehicle,
    setVehicleMaintenance,
  } = useOperations();

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [complianceFilter, setComplianceFilter] = useState<string>("ALL");

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAssignDriverModalOpen, setIsAssignDriverModalOpen] = useState(false);
  const [isMaintenanceModalOpen, setIsMaintenanceModalOpen] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [targetDriverId, setTargetDriverId] = useState<string>("");
  const [maintenanceReason, setMaintenanceReason] = useState<string>("Regular Periodic Service");

  // Form State
  const [formData, setFormData] = useState<{
    plateNumber: string;
    model: string;
    category: VehicleCategory;
    year: number;
    seats: number;
    luggageCapacity: number;
    hasAC: boolean;
    fuelType: string;
    color: string;
    fitnessExpiry: string;
    insuranceExpiry: string;
    permitExpiry: string;
    pucExpiry: string;
    status: VehicleStatus;
  }>({
    plateNumber: "",
    model: "",
    category: "Sedan",
    year: 2023,
    seats: 4,
    luggageCapacity: 2,
    hasAC: true,
    fuelType: "Diesel",
    color: "Pearl White",
    fitnessExpiry: "15 Dec 2028",
    insuranceExpiry: "15 Jan 2027",
    permitExpiry: "10 Nov 2028",
    pucExpiry: "18 Dec 2026",
    status: "AVAILABLE",
  });

  // Filtered Vehicles
  const filteredVehicles = useMemo(() => {
    return vehicles.filter((v) => {
      const matchesSearch =
        v.plateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (v.assignedDriverName && v.assignedDriverName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        v.id.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || v.status === statusFilter;

      const matchesCategory =
        categoryFilter === "ALL" || v.category === categoryFilter;

      const matchesCompliance =
        complianceFilter === "ALL" ||
        (complianceFilter === "EXPIRING" &&
          (v.fitnessStatus === "EXPIRING_SOON" ||
            v.insuranceStatus === "EXPIRING_SOON" ||
            v.pucStatus === "EXPIRING_SOON")) ||
        (complianceFilter === "VALID" &&
          v.fitnessStatus === "VALID" &&
          v.insuranceStatus === "VALID" &&
          v.pucStatus === "VALID");

      return matchesSearch && matchesStatus && matchesCategory && matchesCompliance;
    });
  }, [vehicles, searchQuery, statusFilter, categoryFilter, complianceFilter]);

  // Fleet Statistics
  const totalFleet = vehicles.length;
  const availableCount = vehicles.filter((v) => v.status === "AVAILABLE").length;
  const onTripCount = vehicles.filter((v) => v.status === "ON_TRIP" || v.status === "ASSIGNED").length;
  const maintenanceCount = vehicles.filter((v) => v.status === "MAINTENANCE").length;

  const handleOpenAddModal = () => {
    setFormData({
      plateNumber: "",
      model: "",
      category: "Sedan",
      year: 2024,
      seats: 4,
      luggageCapacity: 2,
      hasAC: true,
      fuelType: "Diesel",
      color: "Pearl White",
      fitnessExpiry: "15 Dec 2028",
      insuranceExpiry: "15 Jan 2027",
      permitExpiry: "10 Nov 2028",
      pucExpiry: "18 Dec 2026",
      status: "AVAILABLE",
    });
    setIsAddModalOpen(true);
  };

  const handleSaveVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.plateNumber || !formData.model) return;

    createVehicle({
      plateNumber: formData.plateNumber.toUpperCase(),
      model: formData.model,
      category: formData.category,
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
      status: formData.status,
    });

    setIsAddModalOpen(false);
  };

  const handleOpenEditModal = (veh: Vehicle) => {
    setSelectedVehicle(veh);
    setFormData({
      plateNumber: veh.plateNumber,
      model: veh.model,
      category: veh.category,
      year: veh.year,
      seats: veh.seats,
      luggageCapacity: veh.luggageCapacity,
      hasAC: veh.hasAC,
      fuelType: veh.fuelType,
      color: veh.color,
      fitnessExpiry: veh.fitnessExpiry,
      insuranceExpiry: veh.insuranceExpiry,
      permitExpiry: veh.permitExpiry,
      pucExpiry: veh.pucExpiry,
      status: veh.status,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVehicle) return;

    updateVehicle(selectedVehicle.id, {
      plateNumber: formData.plateNumber.toUpperCase(),
      model: formData.model,
      category: formData.category,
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
      status: formData.status,
    });

    setIsEditModalOpen(false);
  };

  const handleOpenAssignDriver = (veh: Vehicle) => {
    setSelectedVehicle(veh);
    setTargetDriverId(veh.assignedDriverId || drivers[0]?.id || "");
    setIsAssignDriverModalOpen(true);
  };

  const handleConfirmAssignDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVehicle || !targetDriverId) return;

    assignDriverToVehicle(selectedVehicle.id, targetDriverId);
    setIsAssignDriverModalOpen(false);
  };

  const handleOpenMaintenance = (veh: Vehicle) => {
    setSelectedVehicle(veh);
    setMaintenanceReason(veh.status === "MAINTENANCE" ? "" : "Regular Periodic Service");
    setIsMaintenanceModalOpen(true);
  };

  const handleConfirmMaintenance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedVehicle) return;

    const isEnteringMaintenance = selectedVehicle.status !== "MAINTENANCE";
    setVehicleMaintenance(selectedVehicle.id, isEnteringMaintenance, maintenanceReason);
    setIsMaintenanceModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Fleet & Vehicle Inventory"
        description="Commercial cab asset tracking, fitness certificates, insurance renewals, and maintenance logs."
        breadcrumbs={[
          { label: "Admin Operations", href: "/admin" },
          { label: "Vehicles" },
        ]}
        badge={<Badge variant="primary">{totalFleet} Commercial Vehicles</Badge>}
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={handleOpenAddModal}
          >
            Add Vehicle to Fleet
          </Button>
        }
      />

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-brand-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Total Fleet Assets</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{totalFleet}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <Car className="w-3.5 h-3.5 text-brand-600" />
            <span>Commercial yellow plates</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-emerald-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Available in Depot</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{availableCount}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Ready for assignment</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-blue-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Active / Dispatched</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{onTripCount}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>On road with passengers</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-rose-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Under Maintenance</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{maintenanceCount}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <Wrench className="w-3.5 h-3.5 text-rose-600" />
            <span>Workshop / Inspection</span>
          </div>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div className="sm:col-span-2 md:col-span-1">
            <Input
              placeholder="Search plate (BR01), model, driver..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            />
          </div>

          <div>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: "ALL", label: "All Fleet Statuses" },
                { value: "AVAILABLE", label: "Available" },
                { value: "ASSIGNED", label: "Assigned" },
                { value: "ON_TRIP", label: "On Trip" },
                { value: "MAINTENANCE", label: "In Maintenance" },
              ]}
            />
          </div>

          <div>
            <Select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              options={[
                { value: "ALL", label: "All Vehicle Categories" },
                { value: "Sedan", label: "Sedan (Etios / Dzire)" },
                { value: "SUV", label: "SUV (Ertiga / Carens)" },
                { value: "Innova", label: "Innova Crysta" },
                { value: "Tempo Traveller", label: "Tempo Traveller" },
              ]}
            />
          </div>

          <div>
            <Select
              value={complianceFilter}
              onChange={(e) => setComplianceFilter(e.target.value)}
              options={[
                { value: "ALL", label: "All Compliance Records" },
                { value: "EXPIRING", label: "Expiring Soon (Alerts)" },
                { value: "VALID", label: "Fully Compliant" },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Vehicle Fleet Table */}
      <TableContainer>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Asset ID</TableHead>
              <TableHead>Registration Plate</TableHead>
              <TableHead>Model & Specs</TableHead>
              <TableHead>Assigned Chauffeur</TableHead>
              <TableHead>Fuel & Year</TableHead>
              <TableHead>Fitness Expiry</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredVehicles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-slate-500 text-sm">
                  No vehicles found matching current filter criteria.
                </TableCell>
              </TableRow>
            ) : (
              filteredVehicles.map((v) => (
                <TableRow key={v.id}>
                  <TableCell className="font-mono text-xs font-semibold text-slate-900">
                    <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-200">
                      {v.id}
                    </span>
                  </TableCell>

                  <TableCell className="text-xs">
                    <div className="font-mono font-bold text-slate-900 text-sm bg-slate-50 px-2 py-0.5 rounded border border-slate-200 inline-block">
                      {v.plateNumber}
                    </div>
                  </TableCell>

                  <TableCell className="text-xs">
                    <div className="font-bold text-slate-900">{v.model}</div>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-0.5">
                      <Badge variant="neutral" size="sm">
                        {v.category}
                      </Badge>
                      <span>{v.seats} Seats · AC</span>
                    </div>
                  </TableCell>

                  <TableCell className="text-xs">
                    {v.assignedDriverName ? (
                      <div>
                        <div className="font-semibold text-slate-900 flex items-center gap-1">
                          <UserCheck className="w-3.5 h-3.5 text-brand-600" />
                          <span>{v.assignedDriverName}</span>
                        </div>
                        <div className="text-slate-500 font-mono text-[11px]">
                          {v.assignedDriverPhone}
                        </div>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">Unassigned</span>
                    )}
                  </TableCell>

                  <TableCell className="text-xs text-slate-700">
                    <div className="font-medium">{v.fuelType}</div>
                    <div className="text-slate-500 text-[11px]">Mfg: {v.year}</div>
                  </TableCell>

                  <TableCell className="text-xs">
                    <div className="font-mono text-slate-900">{v.fitnessExpiry}</div>
                    {v.fitnessStatus === "EXPIRING_SOON" ? (
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-semibold px-1.5 py-0.2 rounded border border-amber-300 inline-block mt-0.5">
                        Expiring Soon
                      </span>
                    ) : (
                      <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                        <CheckCircle className="w-3 h-3" /> Valid
                      </span>
                    )}
                  </TableCell>

                  <TableCell className="text-xs">
                    <StatusBadge status={v.status} size="sm" />
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0"
                        title="Assign Chauffeur"
                        onClick={() => handleOpenAssignDriver(v)}
                      >
                        <LinkIcon className="w-3.5 h-3.5 text-slate-600" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        className={`h-7 w-7 p-0 ${
                          v.status === "MAINTENANCE"
                            ? "text-emerald-600 hover:bg-emerald-50"
                            : "text-rose-600 hover:bg-rose-50"
                        }`}
                        title={v.status === "MAINTENANCE" ? "Return to Service" : "Mark Maintenance"}
                        onClick={() => handleOpenMaintenance(v)}
                      >
                        <Wrench className="w-3.5 h-3.5" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0"
                        title="Quick Edit"
                        onClick={() => handleOpenEditModal(v)}
                      >
                        <Edit2 className="w-3.5 h-3.5 text-slate-600" />
                      </Button>

                      <Link href={`/admin/vehicles/${v.id}`}>
                        <Button variant="outline" size="sm" className="h-7 text-xs px-2.5">
                          Manage
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Vehicle Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Commercial Vehicle to Fleet"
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
                placeholder="BR01 AB 1234"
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
                placeholder="e.g. Toyota Innova Crysta"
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
                Manufacturing Year
              </label>
              <Input
                type="number"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fuel Type
              </label>
              <Select
                value={formData.fuelType}
                onChange={(e) => setFormData({ ...formData, fuelType: e.target.value })}
                options={[
                  { value: "Diesel", label: "Diesel" },
                  { value: "CNG + Petrol", label: "CNG + Petrol" },
                  { value: "CNG", label: "CNG Pure" },
                  { value: "Petrol", label: "Petrol" },
                  { value: "Electric", label: "Electric EV" },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Passenger Seats
              </label>
              <Input
                type="number"
                value={formData.seats}
                onChange={(e) => setFormData({ ...formData, seats: Number(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Luggage Capacity
              </label>
              <Input
                type="number"
                value={formData.luggageCapacity}
                onChange={(e) => setFormData({ ...formData, luggageCapacity: Number(e.target.value) })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Color
              </label>
              <Input
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Fitness Certificate Expiry
              </label>
              <Input
                value={formData.fitnessExpiry}
                onChange={(e) => setFormData({ ...formData, fitnessExpiry: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Commercial Insurance Expiry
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
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Register Vehicle
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Vehicle Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={`Edit Vehicle Asset: ${selectedVehicle?.plateNumber}`}
        size="lg"
      >
        <form onSubmit={handleUpdateVehicle} className="space-y-4">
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
        title={`Assign Chauffeur to ${selectedVehicle?.plateNumber}`}
        size="md"
      >
        <form onSubmit={handleConfirmAssignDriver} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs">
            <div className="font-semibold text-slate-900">{selectedVehicle?.plateNumber} · {selectedVehicle?.model}</div>
            <div className="text-slate-500 mt-0.5">Currently assigned to: {selectedVehicle?.assignedDriverName || "Unassigned"}</div>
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
            {selectedVehicle?.assignedDriverName && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-rose-600 border-rose-200 hover:bg-rose-50"
                onClick={() => {
                  if (selectedVehicle) {
                    unassignDriverFromVehicle(selectedVehicle.id);
                    setIsAssignDriverModalOpen(false);
                  }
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
          selectedVehicle?.status === "MAINTENANCE"
            ? `Return ${selectedVehicle?.plateNumber} to Active Service`
            : `Send ${selectedVehicle?.plateNumber} to Workshop Maintenance`
        }
        size="md"
      >
        <form onSubmit={handleConfirmMaintenance} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs">
            <div className="font-semibold text-slate-900">{selectedVehicle?.plateNumber} · {selectedVehicle?.model}</div>
            <div className="text-slate-500 mt-0.5">Current Status: {selectedVehicle?.status}</div>
          </div>

          {selectedVehicle?.status === "MAINTENANCE" ? (
            <div className="text-xs text-slate-700 space-y-2">
              <p>
                This action will mark the vehicle as <strong>AVAILABLE</strong> in the central fleet repository, allowing dispatchers to assign trips to it.
              </p>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Maintenance Work / Service Reason *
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
              variant={selectedVehicle?.status === "MAINTENANCE" ? "primary" : "danger"}
              size="sm"
            >
              {selectedVehicle?.status === "MAINTENANCE" ? "Return to Service" : "Confirm Maintenance"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
