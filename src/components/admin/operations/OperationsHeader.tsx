"use client";

import React from "react";
import { useOperations } from "@/context/OperationsContext";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { RefreshCw, Calendar as CalendarIcon, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function OperationsHeader() {
  const { lastUpdated, isRefreshing, refreshDashboard } = useOperations();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Operations Control Center
          </h1>
          <Badge variant="success" dot size="sm" className="hidden sm:inline-flex">
            Live Dispatch
          </Badge>
        </div>
        <p className="text-xs sm:text-sm text-slate-500">
          Monitor today's bookings, dispatch activity and fleet availability.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {/* Date Selector */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 bg-white shadow-xs text-xs font-semibold text-slate-800">
          <CalendarIcon className="w-3.5 h-3.5 text-slate-500" />
          <span>Saturday, 08 August 2026</span>
        </div>

        {/* Last Updated Timestamp & Refresh Button */}
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-400 font-mono hidden md:inline-block">
            Updated: {lastUpdated}
          </span>
          <button
            onClick={refreshDashboard}
            disabled={isRefreshing}
            aria-label="Refresh Dashboard data"
            title="Refresh Dashboard"
            className="inline-flex items-center justify-center p-2 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shadow-xs focus:outline-none focus:ring-2 focus:ring-slate-400 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw
              className={cn("w-3.5 h-3.5", isRefreshing && "animate-spin text-blue-600")}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
