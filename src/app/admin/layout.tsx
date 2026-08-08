import React from "react";
import type { Metadata } from "next";
import { AdminLayoutClient } from "@/components/admin/AdminLayoutClient";

export const metadata: Metadata = {
  title: "Admin Operations & Dispatch CRM — PATNA CABS",
  description: "Operational dispatch console, fleet tracking, driver roster, and billing management.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminLayoutClient>{children}</AdminLayoutClient>
  );
}
