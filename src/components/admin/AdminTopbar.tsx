"use client";

import React from "react";
import Link from "next/link";
import {
  Menu,
  Search,
  Plus,
  Bell,
  User,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface AdminTopbarProps {
  onToggleSidebar?: () => void;
  onNewBookingClick?: () => void;
}

export function AdminTopbar({ onToggleSidebar, onNewBookingClick }: AdminTopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 shadow-2xs">
      {/* Left side: Hamburger & Search */}
      <div className="flex items-center gap-3 flex-1 max-w-lg">
        <button
          onClick={onToggleSidebar}
          className="p-1.5 rounded-md text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-sm hidden sm:block">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search booking #, phone, cab plate (e.g. BR01)..."
            className="h-8.5 w-full rounded-md border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 transition-colors"
          />
        </div>
      </div>

      {/* Right side: Hub status, Quick Actions, Profile */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 text-[11px] text-slate-600 font-medium border border-slate-200">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <span>HQ: Patna Junction Desk</span>
        </div>

        <Link href="/admin/bookings">
          <Button
            size="sm"
            variant="primary"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={onNewBookingClick}
            className="text-xs"
          >
            <span className="hidden xs:inline">New Booking</span>
            <span className="xs:hidden">New</span>
          </Button>
        </Link>

        {/* Notifications */}
        <button
          className="relative p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white" />
        </button>

        {/* User profile */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
          <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-semibold">
            VS
          </div>
          <div className="hidden lg:flex flex-col text-left">
            <span className="text-xs font-medium text-slate-900 leading-tight">
              Vikram Sahay
            </span>
            <span className="text-[10px] text-slate-500">
              Shift Controller
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
