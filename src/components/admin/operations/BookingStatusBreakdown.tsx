"use client";

import React from "react";
import { useOperations } from "@/context/OperationsContext";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";

export function BookingStatusBreakdown() {
  const { statusBreakdown } = useOperations();
  const total = statusBreakdown.reduce((acc, item) => acc + item.count, 0);

  return (
    <Card className="bg-white shadow-xs">
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base text-slate-900">Booking Status</CardTitle>
          <p className="text-xs text-slate-500 mt-0.5">Today's lifecycle distribution</p>
        </div>
        <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
          {total} Total
        </span>
      </CardHeader>

      <CardContent className="p-4 space-y-3.5">
        {/* Cumulative Visual Progress Bar */}
        <div className="w-full h-2.5 rounded-full overflow-hidden bg-slate-100 flex">
          {statusBreakdown.map((item) => (
            <div
              key={item.status}
              style={{ width: `${item.percentage}%` }}
              className={`${item.color} h-full`}
              title={`${item.status}: ${item.count} (${item.percentage}%)`}
            />
          ))}
        </div>

        {/* Detailed Horizontal Breakdown List */}
        <div className="space-y-2.5 pt-1 text-xs">
          {statusBreakdown.map((item) => (
            <div key={item.status} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-xs ${item.color} shrink-0`} />
                <span className="font-medium text-slate-700">{item.status}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-mono text-[11px]">{item.percentage}%</span>
                <span className="font-mono font-bold text-slate-900 w-6 text-right">
                  {item.count}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
