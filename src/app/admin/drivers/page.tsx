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
  UserCheck,
  Plus,
  Search,
  Phone,
  ShieldCheck,
  Star,
  Car,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
  Edit2,
  Calendar,
  Clock,
  Award,
  Link as LinkIcon,
} from "lucide-react";
import { useOperations } from "@/context/OperationsContext";
import { Driver, DriverStatus, ComplianceStatus } from "@/data/mockData";

export default function AdminDriversPage() {
  const {
    drivers,
    vehicles,
    createDriver,
    updateDriver,
    assignVehicleToDriver,
    unassignVehicleFromDriver,
  } = useOperations();

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [complianceFilter, setComplianceFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<string>("DEFAULT");

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAssignVehicleModalOpen, setIsAssignVehicleModalOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [targetVehicleId, setTargetVehicleId] = useState<string>("");

  // Form State
  const [formData, setFormData] = useState<{
    name: string;
    phone: string;
    email: string;
    address: string;
    dob: string;
    licenseNumber: string;
    licenseType: "Commercial LMV" | "Commercial HMV" | "Commercial PSV";
    licenseExpiry: string;
    joiningDate: string;
    emergencyContactName: string;
    emergencyContactPhone: string;
    experience: string;
    status: DriverStatus;
  }>({
    name: "",
    phone: "",
    email: "",
    address: "",
    dob: "15 May 1990",
    licenseNumber: "",
    licenseType: "Commercial LMV",
    licenseExpiry: "18 Dec 2027",
    joiningDate: "08 Aug 2026",
    emergencyContactName: "",
    emergencyContactPhone: "",
    experience: "5 Yrs",
    status: "AVAILABLE",
  });

  // Filtered & Sorted Drivers
  const filteredDrivers = useMemo(() => {
    return drivers
      .filter((d) => {
        const matchesSearch =
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.licenseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.assignedVehiclePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.vehicleModel.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.id.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus =
          statusFilter === "ALL" || d.status === statusFilter;

        const matchesCompliance =
          complianceFilter === "ALL" || d.licenseStatus === complianceFilter;

        return matchesSearch && matchesStatus && matchesCompliance;
      })
      .sort((a, b) => {
        if (sortBy === "RATING_HIGH") {
          return b.rating - a.rating;
        }
        if (sortBy === "TRIPS_HIGH") {
          return b.tripsCompleted - a.tripsCompleted;
        }
        if (sortBy === "NAME_ASC") {
          return a.name.localeCompare(b.name);
        }
        return 0;
      });
  }, [drivers, searchQuery, statusFilter, complianceFilter, sortBy]);

  // Statistics
  const totalDrivers = drivers.length;
  const availableDrivers = drivers.filter((d) => d.status === "AVAILABLE").length;
  const onTripDrivers = drivers.filter((d) => d.status === "ON_TRIP" || d.status === "ASSIGNED").length;
  const expiringSoonLicenses = drivers.filter((d) => d.licenseStatus === "EXPIRING_SOON").length;

  const handleOpenAddModal = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      dob: "15 May 1990",
      licenseNumber: "",
      licenseType: "Commercial LMV",
      licenseExpiry: "18 Dec 2027",
      joiningDate: "08 Aug 2026",
      emergencyContactName: "",
      emergencyContactPhone: "",
      experience: "5 Yrs",
      status: "AVAILABLE",
    });
    setIsAddModalOpen(true);
  };

  const handleSaveDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.licenseNumber) return;

    createDriver({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      dob: formData.dob,
      licenseNumber: formData.licenseNumber,
      licenseType: formData.licenseType,
      licenseExpiry: formData.licenseExpiry,
      joiningDate: formData.joiningDate,
      emergencyContactName: formData.emergencyContactName,
      emergencyContactPhone: formData.emergencyContactPhone,
      experience: formData.experience,
      status: formData.status,
    });

    setIsAddModalOpen(false);
  };

  const handleOpenEditModal = (driver: Driver) => {
    setSelectedDriver(driver);
    setFormData({
      name: driver.name,
      phone: driver.phone,
      email: driver.email,
      address: driver.address,
      dob: driver.dob,
      licenseNumber: driver.licenseNumber,
      licenseType: driver.licenseType,
      licenseExpiry: driver.licenseExpiry,
      joiningDate: driver.joiningDate,
      emergencyContactName: driver.emergencyContactName || "",
      emergencyContactPhone: driver.emergencyContactPhone || "",
      experience: driver.experience,
      status: driver.status,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateDriver = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDriver) return;

    updateDriver(selectedDriver.id, {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      address: formData.address,
      dob: formData.dob,
      licenseNumber: formData.licenseNumber,
      licenseType: formData.licenseType,
      licenseExpiry: formData.licenseExpiry,
      emergencyContactName: formData.emergencyContactName,
      emergencyContactPhone: formData.emergencyContactPhone,
      experience: formData.experience,
      status: formData.status,
    });

    setIsEditModalOpen(false);
  };

  const handleOpenAssignVehicle = (driver: Driver) => {
    setSelectedDriver(driver);
    const existingVehicle = vehicles.find((v) => v.plateNumber === driver.assignedVehiclePlate);
    setTargetVehicleId(existingVehicle ? existingVehicle.id : vehicles[0]?.id || "");
    setIsAssignVehicleModalOpen(true);
  };

  const handleConfirmAssignVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDriver || !targetVehicleId) return;

    assignVehicleToDriver(selectedDriver.id, targetVehicleId);
    setIsAssignVehicleModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Driver Roster & Chauffeur Management"
        description="Commercial heavy/light motor license tracking, duty shifts, and vehicle allocation."
        breadcrumbs={[
          { label: "Admin Operations", href: "/admin" },
          { label: "Drivers" },
        ]}
        badge={<Badge variant="success" dot>{availableDrivers + onTripDrivers} Chauffeurs On Duty</Badge>}
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={handleOpenAddModal}
          >
            Add New Chauffeur
          </Button>
        }
      />

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-brand-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Total Chauffeurs</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{totalDrivers}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <UserCheck className="w-3.5 h-3.5 text-brand-600" />
            <span>Verified commercial drivers</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-emerald-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Available Now</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{availableDrivers}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Ready for dispatch</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-blue-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">On Active Trips</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{onTripDrivers}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>Assigned / in transit</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-amber-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">License Alerts</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{expiringSoonLicenses}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            <span>Expiring within 90 days</span>
          </div>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div className="sm:col-span-2 md:col-span-1">
            <Input
              placeholder="Search name, phone, license, vehicle..."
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
                { value: "ALL", label: "All Driver Statuses" },
                { value: "AVAILABLE", label: "Available" },
                { value: "ASSIGNED", label: "Assigned" },
                { value: "ON_TRIP", label: "On Trip" },
                { value: "OFF_DUTY", label: "Off Duty" },
              ]}
            />
          </div>

          <div>
            <Select
              value={complianceFilter}
              onChange={(e) => setComplianceFilter(e.target.value)}
              options={[
                { value: "ALL", label: "All Compliance Statuses" },
                { value: "VALID", label: "Valid Licenses" },
                { value: "EXPIRING_SOON", label: "Expiring Soon (Alert)" },
              ]}
            />
          </div>

          <div>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: "DEFAULT", label: "Sort: Default" },
                { value: "RATING_HIGH", label: "Sort: Highest Rating" },
                { value: "TRIPS_HIGH", label: "Sort: Most Trips Done" },
                { value: "NAME_ASC", label: "Sort: Name (A-Z)" },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Driver Roster Table */}
      <TableContainer>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Driver ID</TableHead>
              <TableHead>Chauffeur & Contact</TableHead>
              <TableHead>Commercial License</TableHead>
              <TableHead>Assigned Vehicle</TableHead>
              <TableHead>Rating & Experience</TableHead>
              <TableHead>Total Trips</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDrivers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-slate-500 text-sm">
                  No chauffeurs found matching current filters.
                </TableCell>
              </TableRow>
            ) : (
              filteredDrivers.map((d) => (
                <TableRow key={d.id}>
                  <TableCell className="font-mono text-xs font-semibold text-slate-900">
                    <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-200">
                      {d.id}
                    </span>
                  </TableCell>

                  <TableCell className="text-xs">
                    <div className="font-bold text-slate-900">{d.name}</div>
                    <div className="text-slate-500 font-mono mt-0.5">{d.phone}</div>
                  </TableCell>

                  <TableCell className="text-xs">
                    <div className="font-mono font-semibold text-slate-900">{d.licenseNumber}</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-[11px] text-slate-500">{d.licenseType}</span>
                      {d.licenseStatus === "EXPIRING_SOON" ? (
                        <span className="text-[10px] bg-amber-100 text-amber-800 font-semibold px-1.5 py-0.2 rounded border border-amber-300">
                          Exp: {d.licenseExpiry}
                        </span>
                      ) : (
                        <span className="text-[11px] text-slate-400">· Exp {d.licenseExpiry}</span>
                      )}
                    </div>
                  </TableCell>

                  <TableCell className="text-xs">
                    {d.assignedVehiclePlate !== "Unassigned" ? (
                      <div>
                        <div className="font-semibold text-slate-900 flex items-center gap-1">
                          <Car className="w-3.5 h-3.5 text-slate-500" />
                          <span>{d.vehicleModel}</span>
                        </div>
                        <div className="font-mono text-[11px] text-brand-700 font-bold">
                          {d.assignedVehiclePlate}
                        </div>
                      </div>
                    ) : (
                      <span className="text-slate-400 italic">Unassigned</span>
                    )}
                  </TableCell>

                  <TableCell className="text-xs">
                    <div className="flex items-center gap-1 font-bold text-amber-700">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{d.rating.toFixed(1)}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{d.experience} driving exp</div>
                  </TableCell>

                  <TableCell className="text-xs font-bold text-slate-900 font-mono">
                    {d.tripsCompleted}
                  </TableCell>

                  <TableCell className="text-xs">
                    <StatusBadge status={d.status} size="sm" />
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0"
                        title="Assign Vehicle"
                        onClick={() => handleOpenAssignVehicle(d)}
                      >
                        <LinkIcon className="w-3.5 h-3.5 text-slate-600" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0"
                        title="Quick Edit"
                        onClick={() => handleOpenEditModal(d)}
                      >
                        <Edit2 className="w-3.5 h-3.5 text-slate-600" />
                      </Button>
                      <Link href={`/admin/drivers/${d.id}`}>
                        <Button variant="outline" size="sm" className="h-7 text-xs px-2.5">
                          Profile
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

      {/* Add Chauffeur Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New Chauffeur"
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
                placeholder="e.g. Ramesh Kumar"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mobile Number *
              </label>
              <Input
                required
                placeholder="+91 98765 00000"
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
                placeholder="BR-012024000101"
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
                    licenseType: e.target.value as "Commercial LMV" | "Commercial HMV" | "Commercial PSV",
                  })
                }
                options={[
                  { value: "Commercial LMV", label: "Commercial LMV (Light Motor)" },
                  { value: "Commercial HMV", label: "Commercial HMV (Heavy Motor)" },
                  { value: "Commercial PSV", label: "Commercial PSV (Passenger Service)" },
                ]}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                License Expiry Date
              </label>
              <Input
                placeholder="15 Dec 2028"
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
                placeholder="e.g. 7 Yrs"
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
                  { value: "AVAILABLE", label: "Available for Duty" },
                  { value: "OFF_DUTY", label: "Off Duty" },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Residential Address in Patna
            </label>
            <Input
              placeholder="House, Mohalla, Post, Patna - 8000XX"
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
                placeholder="e.g. Sunita Devi (Wife)"
                value={formData.emergencyContactName}
                onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Emergency Contact Phone
              </label>
              <Input
                placeholder="+91 98765 00000"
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
              onClick={() => setIsAddModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Enroll Chauffeur
            </Button>
          </div>
        </form>
      </Modal>

      {/* Quick Edit Chauffeur Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={`Edit Chauffeur: ${selectedDriver?.id}`}
        size="lg"
      >
        <form onSubmit={handleUpdateDriver} className="space-y-4">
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
                Mobile Number *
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
                License Number *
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
                Operational Status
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
        title={`Assign Fleet Vehicle to ${selectedDriver?.name}`}
        size="md"
      >
        <form onSubmit={handleConfirmAssignVehicle} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs">
            <div className="font-semibold text-slate-900">{selectedDriver?.name} ({selectedDriver?.id})</div>
            <div className="text-slate-500 mt-0.5">Currently assigned to: {selectedDriver?.assignedVehiclePlate}</div>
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
            {selectedDriver?.assignedVehiclePlate !== "Unassigned" && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="text-rose-600 border-rose-200 hover:bg-rose-50"
                onClick={() => {
                  if (selectedDriver) {
                    unassignVehicleFromDriver(selectedDriver.id);
                    setIsAssignVehicleModalOpen(false);
                  }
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
