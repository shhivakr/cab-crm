"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { useOperations } from "@/context/OperationsContext";
import {
  Settings,
  ShieldCheck,
  Check,
  Building,
  Phone,
  Mail,
  Clock,
  DollarSign,
  RotateCcw,
  AlertTriangle,
  Database,
  FileSpreadsheet,
  CheckCircle2,
  Car,
  Users,
  Calendar,
} from "lucide-react";

export default function AdminSettingsPage() {
  const { bookings, drivers, vehicles, customers, resetDemoData } = useOperations();
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [showResetSuccess, setShowResetSuccess] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  const handleReset = () => {
    resetDemoData();
    setIsResetModalOpen(false);
    setShowResetSuccess(true);
    setTimeout(() => {
      setShowResetSuccess(false);
    }, 4500);
  };

  const handleSaveNotification = (section: string) => {
    setSaveSuccessMsg(`${section} configuration saved successfully.`);
    setTimeout(() => {
      setSaveSuccessMsg(null);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="System & Operational Settings"
        description="Configure dispatch hub parameters, tariff formulas, communication alerts, and live demo environment."
        breadcrumbs={[
          { label: "Admin CRM", href: "/admin" },
          { label: "Settings" },
        ]}
        badge={<Badge variant="neutral">Platform Config v1.4</Badge>}
      />

      {/* Notifications */}
      {showResetSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-3 text-emerald-800 text-xs font-medium animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div className="flex-1">
            <span className="font-semibold text-emerald-900">Demo State Reset Completed!</span>
            <span className="text-emerald-700 ml-1">
              All bookings, chauffeur assignments, fleet rosters, and financial records have been restored to initial demo defaults.
            </span>
          </div>
          <button
            onClick={() => setShowResetSuccess(false)}
            className="text-emerald-600 hover:text-emerald-800 text-xs underline ml-auto"
          >
            Dismiss
          </button>
        </div>
      )}

      {saveSuccessMsg && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2 text-blue-800 text-xs font-medium">
          <Check className="w-4 h-4 text-blue-600 shrink-0" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company & Central Hub Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Company & Central Hub Details</CardTitle>
            <CardDescription>Printed on passenger booking receipts, duty slips, and tax invoices</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <Input
              label="Operating Company Name"
              defaultValue="Patna Cabs Commercial Fleet Ltd"
              leftIcon={<Building className="w-4 h-4 text-slate-400" />}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Control Room Hotline"
                defaultValue="+91 94310 12345"
                leftIcon={<Phone className="w-4 h-4 text-slate-400" />}
              />
              <Input
                label="Dispatch Email"
                defaultValue="dispatch@patnacabs.in"
                leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
              />
            </div>
            <Input
              label="Base Depot Address"
              defaultValue="Near Gate No. 2, Patna Airport Road, Sheikhpura, Patna - 800014"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="GSTIN Number"
                defaultValue="10AAECP1234F1Z5"
              />
              <Input
                label="State Jurisdiction"
                defaultValue="Bihar (State Code 10)"
              />
            </div>
          </CardContent>
          <CardFooter>
            <span className="text-xs text-slate-500">Auto-saved to local configuration</span>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Check className="w-3.5 h-3.5" />}
              onClick={() => handleSaveNotification("Company Information")}
            >
              Save Company Info
            </Button>
          </CardFooter>
        </Card>

        {/* Dispatch Rules & Driver Allowances */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Default Tariff & Dispatch Rules</CardTitle>
            <CardDescription>Standard computational rules for automatic rate estimation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Driver Night Allowance (₹)"
                defaultValue="300"
                helperText="Applied between 10:00 PM and 06:00 AM"
              />
              <Input
                label="Driver Outstation Day Bata (₹)"
                defaultValue="350"
                helperText="Daily allowance for outstation journeys"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Minimum Outstation Billed Km/Day"
                defaultValue="250"
                helperText="Standard minimum billing rule"
              />
              <Input
                label="GST Rate (%)"
                defaultValue="5"
                helperText="Commercial passenger transportation (SAC 9964)"
              />
            </div>

            <div className="pt-2">
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Driver Assignment Mode
              </label>
              <Select
                options={[
                  { value: "manual", label: "Manual Controller Allocation Only (Recommended)" },
                  { value: "auto_nearest", label: "Auto-suggest nearest available driver in depot" },
                ]}
                defaultValue="manual"
              />
            </div>
          </CardContent>
          <CardFooter>
            <span className="text-xs text-slate-500">Tariffs effective across all portals</span>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Check className="w-3.5 h-3.5" />}
              onClick={() => handleSaveNotification("Tariff Rules")}
            >
              Update Rules
            </Button>
          </CardFooter>
        </Card>

        {/* Communication Gateways */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Dispatch Communication & Alerts</CardTitle>
            <CardDescription>Automatic passenger and chauffeur notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-md flex items-start justify-between">
              <div>
                <div className="font-semibold text-slate-900">SMS Gateway (Fast2SMS / Gupshup)</div>
                <div className="text-slate-500 text-[11px] mt-0.5">Send instant SMS upon booking confirmation and chauffeur assignment</div>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-md flex items-start justify-between">
              <div>
                <div className="font-semibold text-slate-900">WhatsApp Business API</div>
                <div className="text-slate-500 text-[11px] mt-0.5">Automated trip duty slip & driver phone link dispatched to passenger</div>
              </div>
              <Badge variant="success">Connected</Badge>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-md flex items-start justify-between">
              <div>
                <div className="font-semibold text-slate-900">Automated Tax Invoice Generation</div>
                <div className="text-slate-500 text-[11px] mt-0.5">Generate GST PDF invoice instantly upon trip completion and fare settlement</div>
              </div>
              <Badge variant="neutral">Enabled</Badge>
            </div>
          </CardContent>
          <CardFooter>
            <span className="text-xs text-slate-500">3 services active</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleSaveNotification("Gateway Connectivity")}
            >
              Test Gateways
            </Button>
          </CardFooter>
        </Card>

        {/* Live Demo Environment & State Management */}
        <Card className="border-amber-200 bg-amber-50/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base flex items-center gap-2 text-slate-900">
                  <Database className="w-4 h-4 text-amber-600" />
                  Client Demo State & Reset
                </CardTitle>
                <CardDescription>
                  Manage the in-memory demo database before sales presentations
                </CardDescription>
              </div>
              <Badge variant="warning">In-Memory Demo</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <div className="bg-white border border-slate-200 rounded-md p-2 text-center">
                <div className="text-lg font-bold text-slate-900">{bookings.length}</div>
                <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                  <Calendar className="w-3 h-3 text-slate-400" /> Bookings
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-md p-2 text-center">
                <div className="text-lg font-bold text-slate-900">{drivers.length}</div>
                <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                  <Users className="w-3 h-3 text-slate-400" /> Chauffeurs
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-md p-2 text-center">
                <div className="text-lg font-bold text-slate-900">{vehicles.length}</div>
                <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                  <Car className="w-3 h-3 text-slate-400" /> Vehicles
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-md p-2 text-center">
                <div className="text-lg font-bold text-slate-900">{customers.length}</div>
                <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
                  <Building className="w-3 h-3 text-slate-400" /> Customers
                </div>
              </div>
            </div>

            <div className="p-3 bg-amber-100/60 border border-amber-300 rounded-md text-amber-900 text-[11px] leading-relaxed flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Client Presentation Tip:</span> Before presenting a live walkthrough, reset the demo data to return all dispatched rides, simulated payments, and newly created bookings back to the standard baseline.
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-amber-50/50 border-t border-amber-200 flex items-center justify-between">
            <span className="text-xs text-slate-600">Reactive state synchronized</span>
            <Button
              variant="outline"
              size="sm"
              className="border-rose-300 text-rose-700 hover:bg-rose-50"
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              onClick={() => setIsResetModalOpen(true)}
            >
              Reset Demo Data
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        title="Reset Demo Data to Initial State?"
        size="md"
        footer={
          <div className="flex justify-end gap-2 w-full">
            <Button variant="outline" size="sm" onClick={() => setIsResetModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
              onClick={handleReset}
            >
              Confirm & Reset
            </Button>
          </div>
        }
      >
        <div className="space-y-3 text-xs text-slate-600">
          <p>
            This action will revert all in-memory entities to the default baseline:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-1 text-slate-700">
            <li>Reset active bookings back to default 48 sample trips</li>
            <li>Revert driver duty statuses and assignments</li>
            <li>Clear newly recorded payments and restore initial ledger</li>
            <li>Reset simulated customer login session to <span className="font-semibold">Rahul Kumar (CUST-101)</span></li>
          </ul>
          <p className="pt-2 text-slate-500">
            This operation is instantaneous and safe for demonstrating repeat customer-to-admin workflows.
          </p>
        </div>
      </Modal>
    </div>
  );
}
