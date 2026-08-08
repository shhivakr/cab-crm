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
import { useOperations } from "@/context/OperationsContext";
import { Booking, PaymentMethod, PaymentStatus } from "@/data/mockData";
import {
  calculatePaymentTotals,
  filterBookingsByDate,
  exportToCSV,
} from "@/lib/analytics";
import {
  CreditCard,
  Download,
  Search,
  Banknote,
  QrCode,
  FileText,
  DollarSign,
  Clock,
  CheckCircle,
  RotateCcw,
  PlusCircle,
  TrendingUp,
  AlertCircle,
  Receipt,
} from "lucide-react";

export default function AdminPaymentsPage() {
  const { bookings, recordPayment, recordRefund } = useOperations();

  // Search & Filters
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [methodFilter, setMethodFilter] = useState<string>("ALL");
  const [dateFilter, setDateFilter] = useState<string>("ALL");

  // Payment Recording Modal State
  const [selectedBookingForPayment, setSelectedBookingForPayment] = useState<Booking | null>(null);
  const [paymentAmount, setPaymentAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("UPI");
  const [paymentRefNo, setPaymentRefNo] = useState<string>("");
  const [paymentNotes, setPaymentNotes] = useState<string>("");

  // Refund Modal State
  const [selectedBookingForRefund, setSelectedBookingForRefund] = useState<Booking | null>(null);
  const [refundAmount, setRefundAmount] = useState<number>(0);
  const [refundReason, setRefundReason] = useState<string>("Customer Cancellation");
  const [refundNotes, setRefundNotes] = useState<string>("");

  // Receipt Modal State (Demo View)
  const [receiptBooking, setReceiptBooking] = useState<Booking | null>(null);

  // Filter Bookings
  const dateFiltered = useMemo(() => {
    return filterBookingsByDate(bookings, dateFilter);
  }, [bookings, dateFilter]);

  const filteredBookings = useMemo(() => {
    return dateFiltered.filter((b) => {
      // Search
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesId = b.id.toLowerCase().includes(query);
        const matchesName = b.customerName.toLowerCase().includes(query);
        const matchesPhone = b.customerPhone.toLowerCase().includes(query);
        if (!matchesId && !matchesName && !matchesPhone) return false;
      }

      // Status
      if (statusFilter !== "ALL" && b.paymentStatus !== statusFilter) return false;

      // Method
      if (methodFilter !== "ALL" && b.paymentMethod !== methodFilter) return false;

      return true;
    });
  }, [dateFiltered, searchTerm, statusFilter, methodFilter]);

  // Overall Financial Totals
  const totals = useMemo(() => {
    return calculatePaymentTotals(bookings);
  }, [bookings]);

  // Handlers for Recording Payment
  const handleOpenPaymentModal = (b: Booking) => {
    setSelectedBookingForPayment(b);
    setPaymentAmount(b.remaining || 0);
    setPaymentMethod(b.paymentMethod || "UPI");
    setPaymentRefNo(`TXN-${Date.now().toString().slice(-6)}`);
    setPaymentNotes("Full clearance");
  };

  const handleSubmitPayment = () => {
    if (!selectedBookingForPayment || paymentAmount <= 0) return;
    recordPayment(
      selectedBookingForPayment.id,
      paymentAmount,
      paymentMethod,
      paymentRefNo,
      paymentNotes
    );
    setSelectedBookingForPayment(null);
  };

  // Handlers for Refund
  const handleOpenRefundModal = (b: Booking) => {
    setSelectedBookingForRefund(b);
    setRefundAmount(b.advance || b.fare);
    setRefundReason("Customer Cancellation");
    setRefundNotes("Processed as requested");
  };

  const handleSubmitRefund = () => {
    if (!selectedBookingForRefund) return;
    recordRefund(
      selectedBookingForRefund.id,
      refundAmount,
      refundReason,
      refundNotes
    );
    setSelectedBookingForRefund(null);
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      "Booking ID",
      "Customer Name",
      "Customer Phone",
      "Trip Date",
      "Pickup Location",
      "Drop Location",
      "Total Fare (INR)",
      "Paid Amount (INR)",
      "Remaining Balance (INR)",
      "Payment Method",
      "Payment Status",
    ];

    const rows = filteredBookings.map((b) => [
      b.id,
      b.customerName,
      b.customerPhone,
      b.pickupDate,
      b.pickupLocation,
      b.dropLocation,
      b.fare,
      b.advance,
      b.remaining,
      b.paymentMethod,
      b.paymentStatus,
    ]);

    exportToCSV(`Collections_Ledger_${Date.now()}`, headers, rows);
  };

  return (
    <div className="space-y-6">
      {/* 1. Page Header */}
      <PageHeader
        title="Payments & Collections Ledger"
        description="Provide a clean collection and receivables workspace with booking reconciliation."
        breadcrumbs={[
          { label: "Admin CRM", href: "/admin" },
          { label: "Payments" },
        ]}
        badge={<Badge variant="primary">Active Ledger: FY 2026–27</Badge>}
        actions={
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Download className="w-3.5 h-3.5" />}
            onClick={handleExportCSV}
          >
            Export Collections CSV
          </Button>
        }
      />

      {/* 2. KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Total Revenue</span>
            <DollarSign className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xl font-bold text-slate-900 font-mono">
            ₹{totals.totalRevenue.toLocaleString("en-IN")}
          </div>
          <p className="text-[11px] text-slate-500">Gross non-cancelled fares</p>
        </Card>

        <Card className="p-4 space-y-1 border-emerald-100 bg-emerald-50/20">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Collected</span>
            <CheckCircle className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-xl font-bold text-emerald-700 font-mono">
            ₹{totals.collected.toLocaleString("en-IN")}
          </div>
          <p className="text-[11px] text-emerald-700">Bank & Cash settlements</p>
        </Card>

        <Card className="p-4 space-y-1 border-amber-100 bg-amber-50/20">
          <div className="flex items-center justify-between text-amber-800">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Pending Receivables</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-xl font-bold text-amber-700 font-mono">
            ₹{totals.pending.toLocaleString("en-IN")}
          </div>
          <p className="text-[11px] text-amber-700">{totals.pendingCount} bookings unpaid</p>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Partial Payments</span>
            <TrendingUp className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xl font-bold text-slate-900 font-mono">
            {totals.partialCount}
          </div>
          <p className="text-[11px] text-slate-500">Partially paid advances</p>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Refunded Total</span>
            <RotateCcw className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-xl font-bold text-slate-800 font-mono">
            ₹{totals.refunded.toLocaleString("en-IN")}
          </div>
          <p className="text-[11px] text-slate-500">Reversed payments</p>
        </Card>
      </div>

      {/* 3. Search & Multi-Parameter Filter Toolbar */}
      <Card className="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="lg:col-span-1">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Search Ledger
            </label>
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Booking ID, Customer, Phone..."
              leftIcon={<Search className="w-4 h-4 text-slate-400" />}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Payment Status
            </label>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: "ALL", label: "All Payment Statuses" },
                { value: "PAID", label: "Paid (Full Clearance)" },
                { value: "PARTIAL", label: "Partial (Advance Paid)" },
                { value: "PENDING", label: "Pending (Unpaid)" },
                { value: "REFUNDED", label: "Refunded" },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Payment Method
            </label>
            <Select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              options={[
                { value: "ALL", label: "All Methods" },
                { value: "Cash", label: "Cash to Driver" },
                { value: "UPI", label: "UPI / QR" },
                { value: "Card", label: "Debit / Credit Card" },
                { value: "Bank Transfer", label: "Bank IMPS / NEFT" },
                { value: "Corporate Credit", label: "Corporate Monthly Account" },
              ]}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1">
              Date Period
            </label>
            <Select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              options={[
                { value: "ALL", label: "All Records" },
                { value: "TODAY", label: "Today (08 Aug)" },
                { value: "THIS_WEEK", label: "This Week" },
                { value: "THIS_MONTH", label: "This Month (August)" },
                { value: "LAST_MONTH", label: "Last Month (July)" },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* 4. Payment Reconciliation Table */}
      <TableContainer>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Booking</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Trip Date</TableHead>
              <TableHead>Fare</TableHead>
              <TableHead>Paid</TableHead>
              <TableHead>Remaining</TableHead>
              <TableHead>Payment Method</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredBookings.length > 0 ? (
              filteredBookings.map((b) => {
                const isPaid = b.paymentStatus === "PAID";
                const isRefunded = b.paymentStatus === "REFUNDED";
                const hasBalance = (b.remaining || 0) > 0;

                return (
                  <TableRow key={b.id}>
                    <TableCell className="font-mono text-xs font-bold text-slate-900">
                      <Link
                        href={`/admin/bookings/${b.id}`}
                        className="hover:text-blue-600 underline"
                      >
                        {b.id}
                      </Link>
                    </TableCell>

                    <TableCell>
                      <div className="text-xs font-semibold text-slate-900">{b.customerName}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{b.customerPhone}</div>
                    </TableCell>

                    <TableCell className="text-xs font-mono text-slate-600">
                      {b.pickupDate}
                    </TableCell>

                    <TableCell className="text-xs font-mono font-bold text-slate-900">
                      ₹{b.fare.toLocaleString("en-IN")}
                    </TableCell>

                    <TableCell className="text-xs font-mono font-semibold text-emerald-700">
                      ₹{b.advance.toLocaleString("en-IN")}
                    </TableCell>

                    <TableCell className="text-xs font-mono font-semibold text-amber-700">
                      ₹{(b.remaining || 0).toLocaleString("en-IN")}
                    </TableCell>

                    <TableCell className="text-xs text-slate-700">
                      <span className="inline-flex items-center gap-1">
                        {b.paymentMethod === "Cash" && <Banknote className="w-3.5 h-3.5 text-emerald-600" />}
                        {b.paymentMethod === "UPI" && <QrCode className="w-3.5 h-3.5 text-indigo-600" />}
                        {b.paymentMethod === "Card" && <CreditCard className="w-3.5 h-3.5 text-blue-600" />}
                        {b.paymentMethod === "Bank Transfer" && <FileText className="w-3.5 h-3.5 text-slate-600" />}
                        {b.paymentMethod || "—"}
                      </span>
                    </TableCell>

                    <TableCell>
                      <StatusBadge status={b.paymentStatus} size="sm" />
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {hasBalance && !isRefunded && (
                          <Button
                            variant="primary"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() => handleOpenPaymentModal(b)}
                          >
                            Record Payment
                          </Button>
                        )}

                        {b.advance > 0 && !isRefunded && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-7 text-xs text-rose-700 hover:bg-rose-50"
                            onClick={() => handleOpenRefundModal(b)}
                          >
                            Refund
                          </Button>
                        )}

                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs"
                          title="View Digital Receipt"
                          onClick={() => setReceiptBooking(b)}
                        >
                          <Receipt className="w-3.5 h-3.5 text-slate-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-10 text-xs text-slate-400">
                  No payment records found matching your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* 5. Record Payment Modal */}
      {selectedBookingForPayment && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedBookingForPayment(null)}
          title={`Record Payment — ${selectedBookingForPayment.id}`}
          description={`Collect fare from ${selectedBookingForPayment.customerName} for ${selectedBookingForPayment.pickupLocation} → ${selectedBookingForPayment.dropLocation}`}
        >
          <div className="space-y-4 text-xs">
            {/* Financial Status Summary */}
            <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 border border-slate-200 rounded-md font-mono text-center">
              <div>
                <div className="text-[10px] text-slate-500 font-sans uppercase">Total Fare</div>
                <div className="font-bold text-slate-900">
                  ₹{selectedBookingForPayment.fare.toLocaleString("en-IN")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-sans uppercase">Currently Paid</div>
                <div className="font-bold text-emerald-700">
                  ₹{selectedBookingForPayment.advance.toLocaleString("en-IN")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-500 font-sans uppercase">Remaining Due</div>
                <div className="font-bold text-amber-700">
                  ₹{selectedBookingForPayment.remaining.toLocaleString("en-IN")}
                </div>
              </div>
            </div>

            {/* Input Amount */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Collection Amount (₹) *
              </label>
              <Input
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(Number(e.target.value))}
                max={selectedBookingForPayment.remaining}
              />
              <span className="text-[11px] text-slate-500 mt-1 block">
                Enter ₹{selectedBookingForPayment.remaining} for complete clearance.
              </span>
            </div>

            {/* Payment Method */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Payment Channel *
              </label>
              <Select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                options={[
                  { value: "UPI", label: "UPI (PhonePe / GPay / Paytm)" },
                  { value: "Cash", label: "Cash to Chauffeur / Counter" },
                  { value: "Card", label: "Debit / Credit Card POS" },
                  { value: "Bank Transfer", label: "Bank Transfer (NEFT / IMPS)" },
                  { value: "Corporate Credit", label: "Corporate Monthly Account" },
                ]}
              />
            </div>

            {/* Reference Number */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Transaction Reference Number
              </label>
              <Input
                value={paymentRefNo}
                onChange={(e) => setPaymentRefNo(e.target.value)}
                placeholder="UPI UTR / Card Auth Code / Receipt #"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Settlement Notes
              </label>
              <Input
                value={paymentNotes}
                onChange={(e) => setPaymentNotes(e.target.value)}
                placeholder="Optional billing note..."
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedBookingForPayment(null)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleSubmitPayment}
                disabled={paymentAmount <= 0}
              >
                Confirm & Record ₹{paymentAmount.toLocaleString("en-IN")}
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* 6. Refund Confirmation Modal */}
      {selectedBookingForRefund && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedBookingForRefund(null)}
          title={`Process Refund — ${selectedBookingForRefund.id}`}
          description={`Issue refund for ${selectedBookingForRefund.customerName}`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-md space-y-1 text-rose-900">
              <div className="font-semibold">Refund Warning</div>
              <div>
                Paid Amount: <strong>₹{selectedBookingForRefund.advance.toLocaleString("en-IN")}</strong>.
                Issuing a refund will adjust account balances and mark the booking payment as REFUNDED.
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Refund Amount (₹) *
              </label>
              <Input
                type="number"
                value={refundAmount}
                onChange={(e) => setRefundAmount(Number(e.target.value))}
                max={selectedBookingForRefund.advance}
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Refund Reason *
              </label>
              <Select
                value={refundReason}
                onChange={(e) => setRefundReason(e.target.value)}
                options={[
                  { value: "Customer Cancellation", label: "Customer Cancellation" },
                  { value: "Duplicate Payment", label: "Duplicate Payment / Excess Fare" },
                  { value: "Service Issue", label: "Service Issue / Vehicle Breakdown" },
                  { value: "Other", label: "Other Operational Reason" },
                ]}
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Manager Authorization Notes
              </label>
              <Input
                value={refundNotes}
                onChange={(e) => setRefundNotes(e.target.value)}
                placeholder="Reason details..."
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedBookingForRefund(null)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="bg-rose-600 hover:bg-rose-700"
                onClick={handleSubmitRefund}
              >
                Confirm Refund of ₹{refundAmount.toLocaleString("en-IN")}
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* 7. Digital Receipt View Modal */}
      {receiptBooking && (
        <Modal
          isOpen={true}
          onClose={() => setReceiptBooking(null)}
          title={`Digital Receipt — ${receiptBooking.id}`}
          description="Tax invoice and collection receipt snapshot"
        >
          <div className="space-y-4 text-xs">
            <div className="p-4 border border-slate-200 rounded-lg bg-slate-50/60 space-y-3 font-mono">
              <div className="flex justify-between items-start border-b border-slate-200 pb-2">
                <div>
                  <div className="font-bold text-slate-900 text-sm">PATNA CAB LOGISTICS</div>
                  <div className="text-[11px] text-slate-500">GSTIN: 10AABCP9876C1Z3</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-slate-900">{receiptBooking.id}</div>
                  <div className="text-[11px] text-slate-500">{receiptBooking.pickupDate}</div>
                </div>
              </div>

              <div className="space-y-1 text-slate-700 font-sans">
                <div><strong>Customer:</strong> {receiptBooking.customerName} ({receiptBooking.customerPhone})</div>
                <div><strong>Route:</strong> {receiptBooking.pickupLocation} → {receiptBooking.dropLocation}</div>
                <div><strong>Vehicle:</strong> {receiptBooking.vehiclePlate || "N/A"} ({receiptBooking.vehicleCategory})</div>
                <div><strong>Chauffeur:</strong> {receiptBooking.driverName || "N/A"}</div>
              </div>

              <div className="border-t border-slate-200 pt-2 space-y-1">
                <div className="flex justify-between font-sans">
                  <span>Gross Trip Fare:</span>
                  <span className="font-mono">₹{receiptBooking.fare.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between font-sans">
                  <span>Amount Settled:</span>
                  <span className="font-mono text-emerald-700 font-bold">
                    ₹{receiptBooking.advance.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between font-sans">
                  <span>Remaining Balance:</span>
                  <span className="font-mono text-amber-700 font-bold">
                    ₹{receiptBooking.remaining.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between font-sans border-t border-slate-200 pt-1">
                  <span>Payment Mode:</span>
                  <span className="font-semibold text-slate-900">{receiptBooking.paymentMethod}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setReceiptBooking(null)}>
                Close Receipt
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
