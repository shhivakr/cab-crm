"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import {
  User,
  Building,
  CheckCircle2,
  Save,
  Phone,
  Mail,
  MapPin,
  FileText,
  ShieldCheck,
  CreditCard,
  Car,
} from "lucide-react";

export default function CustomerProfilePage() {
  const { currentCustomerId, getCustomer, updateCustomer } = useOperations();
  const customer = getCustomer(currentCustomerId) || {
    id: "CUST-101",
    name: "Rahul Kumar",
    phone: "+91 98765 43210",
    email: "rahul.kumar@gmail.com",
    type: "retail",
    status: "ACTIVE",
    city: "Patna",
    companyName: "Kumar Infotech Pvt Ltd",
    gstin: "10AAECP1234F1Z5",
  };

  const [name, setName] = useState(customer.name || "Rahul Kumar");
  const [phone, setPhone] = useState(customer.phone || "+91 98765 43210");
  const [email, setEmail] = useState(customer.email || "rahul.kumar@gmail.com");
  const [city, setCity] = useState(customer.city || "Patna");
  const [companyName, setCompanyName] = useState(customer.companyName || "Kumar Infotech Pvt Ltd");
  const [gstin, setGstin] = useState(customer.gstin || "10AAECP1234F1Z5");
  const [billingAddress, setBillingAddress] = useState("3rd Floor, Maurya Lok Complex, Dak Bungalow, Patna - 800001");
  const [acPreference, setAcPreference] = useState("Cold AC Always On");
  const [preferredVehicle, setPreferredVehicle] = useState("Innova Crysta / Premium Sedan");

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomer(currentCustomerId, {
      name,
      phone,
      email,
      city,
      companyName,
      gstin,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <CustomerNavbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title="Account & Corporate Billing"
          description="Manage your contact information, GSTIN details, and ride preferences."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Customer Portal", href: "/customer" },
            { label: "Profile & Billing" },
          ]}
        />

        {savedSuccess && (
          <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="font-semibold">Profile and billing settings updated successfully.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* 1. PERSONAL INFORMATION */}
          <Card className="border-slate-200 shadow-xs">
            <CardHeader className="border-b border-slate-100 pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <span>Personal Information</span>
                </CardTitle>
                <span className="text-[11px] font-mono text-slate-500 font-semibold">{customer.id}</span>
              </div>
            </CardHeader>
            <CardContent className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rahul Kumar"
                  required
                />
                <Input
                  label="City / Region *"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Patna, Bihar"
                  required
                />
                <Input
                  label="Mobile Number (Primary for SMS & OTP) *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  required
                />
                <Input
                  label="Email Address (for Invoices & Booking confirmation) *"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@example.com"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* 2. CORPORATE BILLING & GSTIN */}
          <Card className="border-slate-200 shadow-xs">
            <CardHeader className="border-b border-slate-100 pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Building className="w-4 h-4 text-purple-600" />
                  <span>Corporate Billing & GSTIN Details</span>
                </CardTitle>
                <Badge variant="purple" size="sm">B2B Invoicing</Badge>
              </div>
              <CardDescription className="text-xs text-slate-500 mt-1">
                Enter your company tax details to receive automated GST tax invoices for business trips.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Registered Company / Organization Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Kumar Infotech Pvt Ltd"
                />
                <Input
                  label="GSTIN (15-digit Tax Identification)"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  placeholder="10AAECP1234F1Z5"
                />
                <div className="sm:col-span-2">
                  <Input
                    label="Official Registered Billing Address"
                    value={billingAddress}
                    onChange={(e) => setBillingAddress(e.target.value)}
                    placeholder="e.g. 3rd Floor, Maurya Lok Complex, Dak Bungalow, Patna - 800001"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 3. TRAVEL & RIDE PREFERENCES */}
          <Card className="border-slate-200 shadow-xs">
            <CardHeader className="border-b border-slate-100 pb-3">
              <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Car className="w-4 h-4 text-emerald-600" />
                <span>Travel Preferences</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Air Conditioning Preference
                  </label>
                  <select
                    value={acPreference}
                    onChange={(e) => setAcPreference(e.target.value)}
                    className="w-full h-10 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 outline-hidden font-medium"
                  >
                    <option value="Cold AC Always On">Cold AC Always On</option>
                    <option value="Moderate Temperature">Moderate Temperature (24°C)</option>
                    <option value="Natural Air / Windows on Highways">Natural Air / Windows on Highways</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-slate-700 block mb-1">
                    Preferred Fleet Class
                  </label>
                  <select
                    value={preferredVehicle}
                    onChange={(e) => setPreferredVehicle(e.target.value)}
                    className="w-full h-10 px-3 text-xs rounded-md border border-slate-300 bg-white text-slate-900 outline-hidden font-medium"
                  >
                    <option value="Innova Crysta / Premium Sedan">Toyota Innova Crysta / Luxury MPV</option>
                    <option value="Sedan (Etios / Dzire)">Sedan (Toyota Etios / Dzire)</option>
                    <option value="SUV (Ertiga / Carens)">SUV (Maruti Ertiga / Carens)</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Save Action */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <Link href="/customer">
              <Button type="button" variant="outline" size="md">
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<Save className="w-4 h-4" />}
              className="font-bold shadow-xs"
            >
              Save Profile Changes
            </Button>
          </div>
        </form>
      </main>

      <CustomerFooter />
    </div>
  );
}
