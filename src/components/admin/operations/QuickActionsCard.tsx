"use client";

import React from "react";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Plus, UserPlus, UserCheck, Car, Calendar } from "lucide-react";

export function QuickActionsCard() {
  return (
    <Card className="bg-white shadow-xs">
      <CardHeader className="pb-3 border-b border-slate-100">
        <CardTitle className="text-base text-slate-900">Quick Actions</CardTitle>
        <p className="text-xs text-slate-500 mt-0.5">Frequent dispatcher operations</p>
      </CardHeader>

      <CardContent className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Link href="/admin/bookings?create=true" className="w-full">
          <Button
            variant="primary"
            size="md"
            className="w-full justify-center"
            leftIcon={<Plus className="w-4 h-4" />}
          >
            New Booking
          </Button>
        </Link>

        <Link href="/admin/customers?create=true" className="w-full">
          <Button
            variant="secondary"
            size="md"
            className="w-full justify-center"
            leftIcon={<UserPlus className="w-4 h-4" />}
          >
            Add Customer
          </Button>
        </Link>

        <Link href="/admin/drivers?create=true" className="w-full">
          <Button
            variant="secondary"
            size="md"
            className="w-full justify-center"
            leftIcon={<UserCheck className="w-4 h-4" />}
          >
            Add Driver
          </Button>
        </Link>

        <Link href="/admin/vehicles?create=true" className="w-full">
          <Button
            variant="secondary"
            size="md"
            className="w-full justify-center"
            leftIcon={<Car className="w-4 h-4" />}
          >
            Add Vehicle
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
