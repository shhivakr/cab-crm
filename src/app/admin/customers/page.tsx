"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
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
  Users,
  Plus,
  Search,
  Phone,
  Mail,
  Building,
  ArrowRight,
  ExternalLink,
  Edit2,
  Filter,
  CheckCircle,
  FileText,
  UserCheck,
  TrendingUp,
} from "lucide-react";
import { useOperations } from "@/context/OperationsContext";
import { Customer, CustomerType, CustomerStatus } from "@/data/mockData";

export default function AdminCustomersPage() {
  const { customers, createCustomer, updateCustomer } = useOperations();

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<string>("RECENT");

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  // Form State for Add Customer
  const [formData, setFormData] = useState<{
    name: string;
    phone: string;
    email: string;
    type: CustomerType;
    companyName: string;
    gstin: string;
    address: string;
    city: string;
    preferredContactMethod: "Phone" | "Email" | "WhatsApp";
    notes: string;
  }>({
    name: "",
    phone: "",
    email: "",
    type: "retail",
    companyName: "",
    gstin: "",
    address: "",
    city: "Patna",
    preferredContactMethod: "Phone",
    notes: "",
  });

  // Filtered & Sorted Customers
  const filteredCustomers = useMemo(() => {
    return customers
      .filter((c) => {
        const matchesSearch =
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.phone.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (c.companyName && c.companyName.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (c.gstin && c.gstin.toLowerCase().includes(searchQuery.toLowerCase())) ||
          c.id.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesType =
          typeFilter === "ALL" ||
          (typeFilter === "RETAIL" && c.type === "retail") ||
          (typeFilter === "CORPORATE" && c.type === "corporate");

        const matchesStatus =
          statusFilter === "ALL" || c.status === statusFilter;

        return matchesSearch && matchesType && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === "SPEND_HIGH") {
          const spendA = parseInt(a.lifetimeSpend.replace(/[^0-9]/g, "")) || 0;
          const spendB = parseInt(b.lifetimeSpend.replace(/[^0-9]/g, "")) || 0;
          return spendB - spendA;
        }
        if (sortBy === "TRIPS_HIGH") {
          return b.totalTrips - a.totalTrips;
        }
        if (sortBy === "NAME_ASC") {
          return a.name.localeCompare(b.name);
        }
        return b.id.localeCompare(a.id);
      });
  }, [customers, searchQuery, typeFilter, statusFilter, sortBy]);

  // Statistics
  const totalCustomers = customers.length;
  const corporateCount = customers.filter((c) => c.type === "corporate").length;
  const retailCount = customers.filter((c) => c.type === "retail").length;
  const activeCount = customers.filter((c) => c.status === "ACTIVE").length;

  const handleOpenAddModal = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      type: "retail",
      companyName: "",
      gstin: "",
      address: "",
      city: "Patna",
      preferredContactMethod: "Phone",
      notes: "",
    });
    setIsAddModalOpen(true);
  };

  const handleSaveCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    createCustomer({
      name: formData.name,
      phone: formData.phone,
      email: formData.email || "customer@example.com",
      type: formData.type,
      companyName: formData.type === "corporate" ? formData.companyName : undefined,
      gstin: formData.type === "corporate" ? formData.gstin : undefined,
      address: formData.address || "Patna, Bihar",
      city: formData.city || "Patna",
      preferredContactMethod: formData.preferredContactMethod,
      notes: formData.notes,
    });

    setIsAddModalOpen(false);
  };

  const handleOpenEditModal = (cust: Customer) => {
    setSelectedCustomer(cust);
    setFormData({
      name: cust.name,
      phone: cust.phone,
      email: cust.email,
      type: cust.type,
      companyName: cust.companyName || "",
      gstin: cust.gstin || "",
      address: cust.address,
      city: cust.city,
      preferredContactMethod: cust.preferredContactMethod || "Phone",
      notes: cust.notes || "",
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer) return;

    updateCustomer(selectedCustomer.id, {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      type: formData.type,
      companyName: formData.type === "corporate" ? formData.companyName : undefined,
      gstin: formData.type === "corporate" ? formData.gstin : undefined,
      address: formData.address,
      city: formData.city,
      preferredContactMethod: formData.preferredContactMethod,
      notes: formData.notes,
    });

    setIsEditModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customer Directory & CRM"
        description="Manage retail passengers, corporate accounts, billing preferences, and historical spend."
        breadcrumbs={[
          { label: "Admin Operations", href: "/admin" },
          { label: "Customers" },
        ]}
        badge={<Badge variant="primary">{totalCustomers} Registered Clients</Badge>}
        actions={
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={handleOpenAddModal}
          >
            Add Customer Account
          </Button>
        }
      />

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-brand-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Total Accounts</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{totalCustomers}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>{activeCount} active in system</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-purple-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Corporate Accounts</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{corporateCount}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <Building className="w-3.5 h-3.5 text-purple-600" />
            <span>Monthly GST invoicing</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-blue-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Retail Passengers</div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{retailCount}</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <Users className="w-3.5 h-3.5 text-blue-600" />
            <span>Direct & portal bookings</span>
          </div>
        </Card>

        <Card className="p-4 border-l-4 border-l-emerald-600">
          <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Top Corporate Client</div>
          <div className="text-base font-bold text-slate-900 mt-1 truncate">Hotel Maurya Patna</div>
          <div className="text-xs text-slate-700 mt-1 flex items-center gap-1 font-medium">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
            <span className="font-mono font-semibold">₹4,12,000</span> (340 Trips)
          </div>
        </Card>
      </div>

      {/* Filter & Search Bar */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by customer name, phone, email, company, GSTIN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            />
          </div>

          <div>
            <Select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              options={[
                { value: "ALL", label: "All Account Types" },
                { value: "RETAIL", label: "Retail Passengers" },
                { value: "CORPORATE", label: "Corporate Desk" },
              ]}
            />
          </div>

          <div>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[
                { value: "RECENT", label: "Sort: Recent Accounts" },
                { value: "SPEND_HIGH", label: "Sort: Highest Spend" },
                { value: "TRIPS_HIGH", label: "Sort: Most Trips" },
                { value: "NAME_ASC", label: "Sort: Customer Name (A-Z)" },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Customer Directory Table */}
      <TableContainer>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer ID</TableHead>
              <TableHead>Client Name & Contact</TableHead>
              <TableHead>Account Type</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Total Trips</TableHead>
              <TableHead>Lifetime Spend</TableHead>
              <TableHead>Last Trip</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCustomers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-12 text-slate-500 text-sm">
                  No customers found matching the search criteria.
                </TableCell>
              </TableRow>
            ) : (
              filteredCustomers.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-mono text-xs font-semibold text-slate-900">
                    <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded border border-slate-200">
                      {c.id}
                    </span>
                  </TableCell>

                  <TableCell className="text-xs">
                    <div className="font-bold text-slate-900">{c.name}</div>
                    <div className="flex items-center gap-2 text-slate-700 font-mono mt-0.5">
                      <span>{c.phone}</span>
                      <span className="text-slate-400">·</span>
                      <span className="text-slate-600 font-sans truncate max-w-[140px]">{c.email}</span>
                    </div>
                  </TableCell>

                  <TableCell className="text-xs">
                    {c.type === "corporate" ? (
                      <div>
                        <Badge variant="purple" size="sm">
                          Corporate
                        </Badge>
                        {c.companyName && (
                          <div className="text-[11px] font-semibold text-slate-800 mt-1 truncate max-w-[160px]">
                            {c.companyName}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Badge variant="neutral" size="sm">
                        Retail
                      </Badge>
                    )}
                  </TableCell>

                  <TableCell className="text-xs text-slate-700 max-w-[150px] truncate">
                    {c.city}
                  </TableCell>

                  <TableCell className="text-xs font-bold text-slate-900 font-mono">
                    {c.totalTrips}
                  </TableCell>

                  <TableCell className="text-xs font-bold text-slate-900 font-mono">
                    {c.lifetimeSpend}
                  </TableCell>

                  <TableCell className="text-xs text-slate-700">
                    {c.lastBookingDate}
                  </TableCell>

                  <TableCell className="text-xs">
                    <Badge variant={c.status === "ACTIVE" ? "success" : "neutral"} size="sm">
                      {c.status}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0"
                        title="Quick Edit"
                        onClick={() => handleOpenEditModal(c)}
                      >
                        <Edit2 className="w-3.5 h-3.5 text-slate-600" />
                      </Button>
                      <Link href={`/admin/customers/${c.id}`}>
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

      {/* Add Customer Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Register New Customer Account"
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
                placeholder="e.g. Rahul Kumar"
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
                placeholder="+91 98765 43210"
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
                placeholder="client@domain.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Account Type *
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
                  Company / Organization Name *
                </label>
                <Input
                  required
                  placeholder="e.g. Medanta Hospital Patna"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-purple-900 mb-1">
                  GSTIN (For Invoicing)
                </label>
                <Input
                  placeholder="10ABCDE1234F1Z9"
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
                placeholder="e.g. Patna (Boring Road)"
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
              Billing Address / Pickup Landmark
            </label>
            <Input
              placeholder="Flat / Building, Street, Area, Patna"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Internal Dispatch Notes
            </label>
            <textarea
              className="w-full text-xs p-2.5 rounded-md border border-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-600 focus:border-brand-600"
              rows={2}
              placeholder="Special passenger preferences, preferred vehicles, discount terms..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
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
              Save Account
            </Button>
          </div>
        </form>
      </Modal>

      {/* Quick Edit Customer Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title={`Edit Customer: ${selectedCustomer?.id}`}
        size="lg"
      >
        <form onSubmit={handleUpdateCustomer} className="space-y-4">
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
              Billing Address
            </label>
            <Input
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Internal Dispatch Notes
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
    </div>
  );
}
