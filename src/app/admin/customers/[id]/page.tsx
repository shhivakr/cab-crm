"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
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
  Users,
  Phone,
  Mail,
  MapPin,
  Building,
  Calendar,
  CreditCard,
  Edit2,
  Plus,
  ArrowLeft,
  ExternalLink,
  Receipt,
  FileText,
  Clock,
  TrendingUp,
  ShieldCheck,
  Compass,
} from "lucide-react";
import { useOperations } from "@/context/OperationsContext";
import { Customer, CustomerType } from "@/data/mockData";

export default function CustomerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const customerId = params.id as string;

  const { getCustomer, getCustomerBookings, updateCustomer, createBooking } = useOperations();
  const customer = getCustomer(customerId);
  const customerBookings = getCustomerBookings(customerId);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isNewBookingModalOpen, setIsNewBookingModalOpen] = useState(false);

  // Edit Form State
  const [formData, setFormData] = useState({
    name: customer?.name || "",
    phone: customer?.phone || "",
    email: customer?.email || "",
    type: customer?.type || "retail",
    companyName: customer?.companyName || "",
    gstin: customer?.gstin || "",
    address: customer?.address || "",
    city: customer?.city || "",
    preferredContactMethod: customer?.preferredContactMethod || "Phone",
    notes: customer?.notes || "",
  });

  // Quick New Booking State for this customer
  const [newBookingData, setNewBookingData] = useState({
    pickupLocation: "",
    dropLocation: "",
    pickupDate: "08 Aug 2026",
    pickupTime: "12:00 PM",
    tripType: "Local" as const,
    vehicleCategory: "Sedan" as const,
    fare: 600,
    paymentMethod: "Cash" as const,
  });

  if (!customer) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Customer Profile"
          description="Customer record not found in system."
          breadcrumbs={[
            { label: "Admin CRM", href: "/admin" },
            { label: "Customers", href: "/admin/customers" },
            { label: customerId },
          ]}
        />
        <Card className="p-8 text-center">
          <div className="text-base font-semibold text-slate-900">Customer account {customerId} not found.</div>
          <p className="text-xs text-slate-500 mt-1">Please check the ID or return to the customer directory.</p>
          <Link href="/admin/customers" className="inline-block mt-4">
            <Button variant="outline" size="sm">
              Back to Customer Directory
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  // Calculate metrics from real connected bookings
  const totalTripsCount = customerBookings.length;
  const totalSpendNum = customerBookings
    .filter((b) => b.status === "COMPLETED")
    .reduce((acc, b) => acc + b.fare, 0);
  const formattedLifetimeSpend =
    totalSpendNum > 0
      ? `₹${totalSpendNum.toLocaleString("en-IN")}`
      : customer.lifetimeSpend;
  const avgTripValue =
    totalTripsCount > 0
      ? `₹${Math.round(totalSpendNum / totalTripsCount).toLocaleString("en-IN")}`
      : "₹0";

  const handleOpenEdit = () => {
    setFormData({
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      type: customer.type,
      companyName: customer.companyName || "",
      gstin: customer.gstin || "",
      address: customer.address,
      city: customer.city,
      preferredContactMethod: customer.preferredContactMethod || "Phone",
      notes: customer.notes || "",
    });
    setIsEditModalOpen(true);
  };

  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomer(customer.id, {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      type: formData.type as CustomerType,
      companyName: formData.type === "corporate" ? formData.companyName : undefined,
      gstin: formData.type === "corporate" ? formData.gstin : undefined,
      address: formData.address,
      city: formData.city,
      preferredContactMethod: formData.preferredContactMethod as any,
      notes: formData.notes,
    });
    setIsEditModalOpen(false);
  };

  const handleCreateQuickTrip = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createBooking({
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      customerEmail: customer.email,
      customerType: customer.type,
      customerCity: customer.city,
      pickupLocation: newBookingData.pickupLocation || "Boring Road",
      dropLocation: newBookingData.dropLocation || "Patna Airport",
      pickupDate: newBookingData.pickupDate,
      pickupTime: newBookingData.pickupTime,
      tripType: newBookingData.tripType,
      vehicleCategory: newBookingData.vehicleCategory,
      fare: Number(newBookingData.fare),
      paymentMethod: customer.type === "corporate" ? "Corporate Credit" : newBookingData.paymentMethod,
      source: customer.type === "corporate" ? "Corporate Desk" : "Phone Reservation",
    });

    setIsNewBookingModalOpen(false);
    router.push(`/admin/bookings/${created.id}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <PageHeader
        title={customer.name}
        description={`Customer CRM Profile · ID: ${customer.id} · Registered ${customer.createdAt}`}
        breadcrumbs={[
          { label: "Admin CRM", href: "/admin" },
          { label: "Customers", href: "/admin/customers" },
          { label: customer.id },
        ]}
        badge={
          <div className="flex items-center gap-2">
            <Badge variant={customer.type === "corporate" ? "purple" : "neutral"}>
              {customer.type === "corporate" ? "Corporate Account" : "Retail Passenger"}
            </Badge>
            <Badge variant={customer.status === "ACTIVE" ? "success" : "neutral"}>
              {customer.status}
            </Badge>
          </div>
        }
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Edit2 className="w-3.5 h-3.5" />}
              onClick={handleOpenEdit}
            >
              Edit Account
            </Button>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-3.5 h-3.5" />}
              onClick={() => setIsNewBookingModalOpen(true)}
            >
              Book New Trip
            </Button>
          </div>
        }
      />

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-brand-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Total Trips</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{totalTripsCount}</div>
          <div className="text-xs text-slate-700 mt-1">Connected in database</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-emerald-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Lifetime Spend</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{formattedLifetimeSpend}</div>
          <div className="text-xs text-slate-700 mt-1">Gross revenue value</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-purple-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Avg Trip Value</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{avgTripValue}</div>
          <div className="text-xs text-slate-700 mt-1">Per completed booking</div>
        </Card>

        <Card className="p-4 border-l-4 border-l-blue-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Last Activity</div>
          <div className="text-base font-bold text-slate-900 mt-1 truncate">{customer.lastBookingDate}</div>
          <div className="text-xs text-slate-700 mt-1">Latest dispatch logged</div>
        </Card>
      </div>

      {/* Customer Information & Billing Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Contact & Profile Details */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-brand-600" />
              Account Details
            </h3>
            <span className="font-mono text-xs text-slate-500">{customer.id}</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-700 block font-semibold">Contact Person</span>
              <span className="font-bold text-slate-900 text-sm">{customer.name}</span>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Direct Phone</span>
              <a
                href={`tel:${customer.phone}`}
                className="font-mono font-bold text-brand-700 hover:underline flex items-center gap-1.5 mt-0.5"
              >
                <Phone className="w-3.5 h-3.5 text-brand-600" />
                {customer.phone}
              </a>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Email Address</span>
              <a
                href={`mailto:${customer.email}`}
                className="text-slate-800 hover:underline flex items-center gap-1.5 mt-0.5 truncate"
              >
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {customer.email}
              </a>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Preferred Channel</span>
              <Badge variant="neutral" size="sm" className="mt-1">
                {customer.preferredContactMethod || "Phone Call"}
              </Badge>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Registered City / Area</span>
              <div className="text-slate-800 flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>{customer.city}</span>
              </div>
            </div>

            <div>
              <span className="text-slate-700 block font-semibold">Primary Address</span>
              <div className="text-slate-700 mt-0.5 bg-slate-50 p-2 rounded border border-slate-200">
                {customer.address}
              </div>
            </div>
          </div>
        </Card>

        {/* Corporate Billing / Special Notes */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Building className="w-4 h-4 text-purple-600" />
              Corporate & Billing
            </h3>
            <Badge variant={customer.type === "corporate" ? "purple" : "neutral"} size="sm">
              {customer.type}
            </Badge>
          </div>

          <div className="space-y-3 text-xs">
            {customer.type === "corporate" ? (
              <>
                <div>
                  <span className="text-slate-700 block font-semibold">Company Name</span>
                  <span className="font-bold text-slate-900 text-sm mt-0.5 block">
                    {customer.companyName || "N/A"}
                  </span>
                </div>

                <div>
                  <span className="text-slate-700 block font-semibold">GSTIN / Tax ID</span>
                  <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 inline-block mt-0.5">
                    {customer.gstin || "Not provided"}
                  </span>
                </div>

                <div>
                  <span className="text-slate-700 block font-semibold">Billing Terms</span>
                  <span className="text-slate-700 block mt-0.5">
                    Monthly Consolidated B2B Invoicing (Net 15 Days)
                  </span>
                </div>
              </>
            ) : (
              <div className="p-3 bg-slate-50 rounded border border-slate-200 text-slate-600">
                This is a standard retail passenger account. Trips are settled per-ride via UPI, Cash, or Card.
              </div>
            )}

            <div className="pt-2 border-t border-slate-100">
              <span className="text-slate-700 block font-semibold mb-1">Dispatch / Handling Notes</span>
              <div className="p-2.5 bg-amber-50 rounded border border-amber-200 text-amber-900 text-xs">
                {customer.notes || "No special passenger preferences or restrictions recorded."}
              </div>
            </div>
          </div>
        </Card>

        {/* Quick Operations Actions */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-600" />
              Quick Actions
            </h3>
          </div>

          <div className="space-y-2.5">
            <Button
              variant="primary"
              className="w-full justify-start text-xs"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setIsNewBookingModalOpen(true)}
            >
              Dispatch New Booking for Customer
            </Button>

            <a href={`tel:${customer.phone}`} className="block">
              <Button
                variant="outline"
                className="w-full justify-start text-xs"
                leftIcon={<Phone className="w-4 h-4 text-slate-600" />}
              >
                Call Customer ({customer.phone})
              </Button>
            </a>

            <a href={`mailto:${customer.email}`} className="block">
              <Button
                variant="outline"
                className="w-full justify-start text-xs"
                leftIcon={<Mail className="w-4 h-4 text-slate-600" />}
              >
                Send Billing Statement / Email
              </Button>
            </a>

            <div className="pt-3 border-t border-slate-100">
              <div className="text-[11px] text-slate-500">
                Customer account active since <strong className="text-slate-700">{customer.createdAt}</strong>.
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Connected Booking History */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-600" />
            Booking History ({customerBookings.length} Trips)
          </h3>
          <span className="text-xs text-slate-500">
            Real-time linked trips for this account
          </span>
        </div>

        <TableContainer>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Pickup Date & Time</TableHead>
                <TableHead>Route (From → To)</TableHead>
                <TableHead>Chauffeur & Vehicle</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Fare</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customerBookings.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-slate-500 text-xs">
                    No bookings found for this customer account.
                  </TableCell>
                </TableRow>
              ) : (
                customerBookings.map((b) => (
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
                      <div className="font-semibold text-slate-900">
                        {b.pickupLocation} → {b.dropLocation}
                      </div>
                      <div className="text-slate-500 text-[11px]">
                        {b.estimatedDistance} · {b.estimatedDuration}
                      </div>
                    </TableCell>

                    <TableCell className="text-xs">
                      {b.driverName ? (
                        <div>
                          <div className="font-semibold text-slate-900">{b.driverName}</div>
                          <div className="text-slate-500 font-mono text-[11px]">
                            {b.vehiclePlate} ({b.vehicleModel})
                          </div>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Unassigned</span>
                      )}
                    </TableCell>

                    <TableCell className="text-xs">
                      <Badge variant="neutral" size="sm">
                        {b.tripType}
                      </Badge>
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

      {/* Edit Customer Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={`Edit Customer Account: ${customer.id}`}
        size="lg"
      >
        <form onSubmit={handleSaveCustomer} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name / Contact Person *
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Account Type
              </label>
              <Select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as CustomerType })}
                options={[
                  { value: "retail", label: "Retail Passenger" },
                  { value: "corporate", label: "Corporate Account (B2B)" },
                ]}
              />
            </div>
          </div>

          {formData.type === "corporate" && (
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-purple-900 mb-1">
                  Company Name
                </label>
                <Input
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-purple-900 mb-1">
                  GSTIN
                </label>
                <Input
                  value={formData.gstin}
                  onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
                />
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                City / Region
              </label>
              <Input
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Preferred Contact Method
              </label>
              <Select
                value={formData.preferredContactMethod}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    preferredContactMethod: e.target.value as "Phone" | "Email" | "WhatsApp",
                  })
                }
                options={[
                  { value: "Phone", label: "Direct Phone Call" },
                  { value: "WhatsApp", label: "WhatsApp Message" },
                  { value: "Email", label: "Email Notification" },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Primary Address
            </label>
            <Input
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Dispatch Notes
            </label>
            <textarea
              className="w-full text-xs p-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-600 focus:border-brand-600"
              rows={2}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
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

      {/* Book New Trip Modal */}
      <Modal
        isOpen={isNewBookingModalOpen}
        onClose={() => setIsNewBookingModalOpen(false)}
        title={`Book Trip for ${customer.name}`}
        size="lg"
      >
        <form onSubmit={handleCreateQuickTrip} className="space-y-4">
          <div className="p-3 bg-slate-50 rounded border border-slate-200 text-xs">
            <div className="font-semibold text-slate-900">{customer.name} · {customer.phone}</div>
            <div className="text-slate-500 mt-0.5">{customer.address || customer.city}</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pickup Location *
              </label>
              <Input
                required
                placeholder="e.g. Boring Road, Patna"
                value={newBookingData.pickupLocation}
                onChange={(e) =>
                  setNewBookingData({ ...newBookingData, pickupLocation: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Drop Location *
              </label>
              <Input
                required
                placeholder="e.g. Patna Airport"
                value={newBookingData.dropLocation}
                onChange={(e) =>
                  setNewBookingData({ ...newBookingData, dropLocation: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pickup Date
              </label>
              <Input
                value={newBookingData.pickupDate}
                onChange={(e) =>
                  setNewBookingData({ ...newBookingData, pickupDate: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pickup Time
              </label>
              <Input
                value={newBookingData.pickupTime}
                onChange={(e) =>
                  setNewBookingData({ ...newBookingData, pickupTime: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Trip Category
              </label>
              <Select
                value={newBookingData.tripType}
                onChange={(e) =>
                  setNewBookingData({ ...newBookingData, tripType: e.target.value as any })
                }
                options={[
                  { value: "Local", label: "Local Point-to-Point" },
                  { value: "Airport", label: "Airport Transfer" },
                  { value: "Outstation", label: "Outstation Trip" },
                  { value: "Corporate", label: "Corporate Duty" },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Vehicle Category
              </label>
              <Select
                value={newBookingData.vehicleCategory}
                onChange={(e) =>
                  setNewBookingData({ ...newBookingData, vehicleCategory: e.target.value as any })
                }
                options={[
                  { value: "Sedan", label: "Sedan (Dzire / Etios)" },
                  { value: "SUV", label: "SUV (Ertiga / Carens)" },
                  { value: "Innova", label: "Toyota Innova Crysta" },
                  { value: "Tempo Traveller", label: "Tempo Traveller" },
                ]}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Estimated Fare (₹) *
              </label>
              <Input
                type="number"
                required
                value={newBookingData.fare}
                onChange={(e) =>
                  setNewBookingData({ ...newBookingData, fare: Number(e.target.value) })
                }
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsNewBookingModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Confirm & Open Trip Sheet
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
