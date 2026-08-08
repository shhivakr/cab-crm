"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { CustomerNavbar } from "@/components/customer/CustomerNavbar";
import { CustomerFooter } from "@/components/customer/CustomerFooter";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import {
  User,
  Phone,
  Mail,
  Building,
  MapPin,
  ShieldCheck,
  Check,
  CheckCircle2,
  Bookmark,
  Plus,
} from "lucide-react";

export default function CustomerProfilePage() {
  const { currentCustomerId, getCustomer, updateCustomer } = useOperations();
  const customer = getCustomer(currentCustomerId);

  const [name, setName] = useState(customer?.name || "Rahul Kumar");
  const [phone, setPhone] = useState(customer?.phone || "+91 98765 43210");
  const [email, setEmail] = useState(customer?.email || "rahul.kumar@gmail.com");
  const [city, setCity] = useState(customer?.city || "Patna");
  const [companyName, setCompanyName] = useState(customer?.companyName || "Kumar Tech Solutions Pvt Ltd");
  const [gstin, setGstin] = useState(customer?.gstin || "10ABCDE1234F1Z9");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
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
    <div className="min-h-screen flex flex-col bg-slate-50">
      <CustomerNavbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <PageHeader
          title="Passenger & Billing Profile"
          description="Manage your contact information, default pickup locations, and GST credentials for corporate billing."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Customer Portal", href: "/customer" },
            { label: "Profile" },
          ]}
          badge={<Badge variant="success" dot>Verified Account (ID: {currentCustomerId})</Badge>}
        />

        {savedSuccess && (
          <div className="mt-4 p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Profile and billing information successfully synchronized with central dispatch.</span>
          </div>
        )}

        <form onSubmit={handleSaveProfile} className="mt-6 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Personal Contact Information</CardTitle>
              <CardDescription>Primary contact for trip SMS notifications and driver dispatch</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  leftIcon={<User className="w-4 h-4 text-slate-400" />}
                />
                <Input
                  label="Mobile Number *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  leftIcon={<Phone className="w-4 h-4 text-slate-400" />}
                />
                <Input
                  label="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
                />
                <Input
                  label="Primary Operating City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  leftIcon={<MapPin className="w-4 h-4 text-slate-400" />}
                />
              </div>
            </CardContent>
            <CardFooter>
              <span className="text-xs text-slate-500">Changes immediately reflect across active bookings</span>
              <Button type="submit" variant="primary" size="sm" leftIcon={<Check className="w-3.5 h-3.5" />}>
                Save Changes
              </Button>
            </CardFooter>
          </Card>

          {/* Corporate / GST Billing */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Corporate / GST Billing Information</CardTitle>
              <CardDescription>Optional company details for automatic GST input tax credit invoices</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Company / Enterprise Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  leftIcon={<Building className="w-4 h-4 text-slate-400" />}
                />
                <Input
                  label="GSTIN Number"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  placeholder="e.g. 10ABCDE1234F1Z9"
                />
              </div>
              <Input
                label="Registered Business Address"
                defaultValue="3rd Floor, Maurya Centre, Fraser Road, Patna - 800001"
              />
            </CardContent>
            <CardFooter>
              <span className="text-xs text-slate-500">GSTIN verified for Bihar jurisdiction (State Code: 10)</span>
              <Button type="submit" variant="outline" size="sm">
                Update GST Info
              </Button>
            </CardFooter>
          </Card>

          {/* Saved Frequent Locations */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">Frequent Locations</CardTitle>
                  <CardDescription>Quick select locations for 1-click booking</CardDescription>
                </div>
                <Badge variant="neutral" size="sm">3 Locations</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white">
                <div className="flex items-center gap-2.5">
                  <Bookmark className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Home</span>
                    <span className="text-slate-500">Boring Road Chauraha, Patna</span>
                  </div>
                </div>
                <Badge variant="neutral" size="sm">Default Pickup</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white">
                <div className="flex items-center gap-2.5">
                  <Bookmark className="w-4 h-4 text-purple-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Office / HQ</span>
                    <span className="text-slate-500">Maurya Lok Complex, Fraser Road, Patna</span>
                  </div>
                </div>
                <Badge variant="neutral" size="sm">Corporate</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white">
                <div className="flex items-center gap-2.5">
                  <Bookmark className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Patna Airport Hub</span>
                    <span className="text-slate-500">Jay Prakash Narayan Airport (PAT), Terminal 1</span>
                  </div>
                </div>
                <Badge variant="neutral" size="sm">Airport Drop</Badge>
              </div>
            </CardContent>
          </Card>
        </form>
      </main>

      <CustomerFooter />
    </div>
  );
}
