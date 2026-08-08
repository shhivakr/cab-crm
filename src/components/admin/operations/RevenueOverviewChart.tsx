"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useOperations } from "@/context/OperationsContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; payload: { day: string; trips: number } }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white text-xs p-2.5 rounded shadow-md border border-slate-700 space-y-1">
        <p className="font-semibold">{label} (Current Week)</p>
        <p className="text-blue-300 font-mono font-bold">
          Revenue: ₹{payload[0].value.toLocaleString("en-IN")}
        </p>
        <p className="text-slate-400 text-[11px] font-mono">
          Trips: {payload[0].payload.trips} Dispatches
        </p>
      </div>
    );
  }
  return null;
};

export function RevenueOverviewChart() {
  const { weeklyRevenue } = useOperations();

  return (
    <Card className="bg-white shadow-xs">
      <CardHeader className="pb-3 border-b border-slate-100 flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-base text-slate-900">Revenue Overview</CardTitle>
          <CardDescription className="text-xs">
            Daily gross revenue for the current week (02 Aug – 08 Aug 2026)
          </CardDescription>
        </div>
        <div className="text-right hidden sm:block">
          <span className="text-xs text-slate-500">Weekly Total: </span>
          <span className="text-sm font-bold text-slate-900 font-mono">₹2,17,750</span>
        </div>
      </CardHeader>

      <CardContent className="pt-4 pb-2 px-2 sm:px-4">
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={weeklyRevenue}
              margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={{ stroke: "#CBD5E1" }}
                tick={{ fill: "#64748B", fontSize: 12 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: "#64748B", fontSize: 11 }}
                tickFormatter={(value) => `₹${value / 1000}k`}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#F1F5F9" }} />
              <Bar
                dataKey="revenue"
                fill="#1E3A8A"
                radius={[3, 3, 0, 0]}
                maxBarSize={44}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
