"use client";

import React from "react";
import Link from "next/link";
import { useOperations } from "@/context/OperationsContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { StatusBadge } from "@/components/ui/Badge";
import { Star, ArrowRight } from "lucide-react";

export function DriverAvailabilityCard() {
  const { drivers, getDriverSummary } = useOperations();
  const summary = getDriverSummary();

  const sampleDrivers = drivers.slice(0, 4);

  return (
    <Card className="bg-white shadow-xs">
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base text-slate-900">Driver Availability</CardTitle>
          <p className="text-xs text-slate-500 mt-0.5">Active duty chauffeur roster</p>
        </div>
        <Link href="/admin/drivers">
          <span className="text-xs text-blue-600 font-medium hover:underline flex items-center gap-1">
            Roster <ArrowRight className="w-3 h-3" />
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
            <div className="text-xs text-slate-500 font-medium">Off Duty</div>
            <div className="text-base font-bold text-slate-600 font-mono mt-0.5">
              {summary.offDuty}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Total</div>
            <div className="text-base font-bold text-slate-900 font-mono mt-0.5">
              {summary.total}
            </div>
          </div>
        </div>

        {/* Driver Mini Roster */}
        <div className="space-y-2 pt-1">
          {sampleDrivers.map((d) => {
            const initials = d.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .substring(0, 2);

            return (
              <Link
                key={d.id}
                href={`/admin/drivers/${d.id}`}
                className="flex items-center justify-between p-2.5 rounded border border-slate-100 bg-slate-50/40 hover:bg-slate-100/70 transition-colors text-xs block"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-slate-800 text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-slate-900">
                      <span>{d.name}</span>
                      <div className="flex items-center gap-0.5 text-amber-700 font-mono text-[11px]">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        <span>{d.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                      Plate: {d.assignedVehiclePlate}
                    </div>
                  </div>
                </div>

                <StatusBadge status={d.status} size="sm" />
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
