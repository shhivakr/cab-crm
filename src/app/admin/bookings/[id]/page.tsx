import React from "react";
import { TripOperationsSheet } from "@/components/admin/bookings/TripOperationsSheet";

export default async function AdminBookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TripOperationsSheet bookingId={id} />;
}
