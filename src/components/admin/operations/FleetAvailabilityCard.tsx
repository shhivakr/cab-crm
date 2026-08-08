"use client";

import React from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { StatusBadge, Badge } from "@/components/ui/Badge";
import { Car, ArrowRight } from "lucide-react";

export function FleetAvailabilityCard() {
  const { vehicles, getFleetSummary } = useOperations();
  const summary = getFleetSummary();

  const sampleFleet = vehicles.slice(0, 4);

  return (
    <Card className="bg-white shadow-xs">
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base text-slate-900">Fleet Availability</CardTitle>
          <p className="text-xs text-slate-500 mt-0.5">Patna depot vehicle status</p>
        </div>
        <Link href="/admin/vehicles">
          <span className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1">
            Manage <ArrowRight className="w-3 h-3" />
          </span>
        </Link>
      </CardHeader>

      <CardContent className="p-4 space-y-4">
        {/* Status Metrics Bar */}
        <div className="grid grid-cols-4 gap-2 text-center p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
          <div>
            <div className="text-xs text-slate-500 font-medium">Available</div>
            <div className="text-base font-bold text-emerald-700 font-mono mt-0.5">
              {summary.available}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">On Trip</div>
            <div className="text-base font-bold text-blue-700 font-mono mt-0.5">
              {summary.onTrip}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Maint.</div>
            <div className="text-base font-bold text-rose-700 font-mono mt-0.5">
              {summary.maintenance}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Total</div>
            <div className="text-base font-bold text-slate-900 font-mono mt-0.5">
              {summary.total}
            </div>
          </div>
        </div>

        {/* Vehicle Mini Roster */}
        <div className="space-y-2 pt-1">
          {sampleFleet.map((v) => (
            <Link
              key={v.id}
              href={`/admin/vehicles/${v.id}`}
              className="flex items-center justify-between p-2.5 rounded border border-slate-100 bg-slate-50/40 hover:bg-slate-100/70 transition-colors text-xs block"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-slate-900">{v.plateNumber}</span>
                  <span className="text-slate-500">• {v.model}</span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Driver: {v.assignedDriverName || "Unassigned"}
                </div>
              </div>
              <StatusBadge status={v.status} size="sm" />
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
