"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  ClipboardList,
  Calendar,
  Users,
  UserCheck,
  Car,
  CreditCard,
  BarChart3,
  Settings,
  X,
  Radio,
  ChevronRight,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string | number;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAVIGATION_SECTIONS: NavSection[] = [
  {
    title: "MAIN",
    items: [
      {
        label: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      {
        label: "Bookings",
        href: "/admin/bookings",
        icon: ClipboardList,
      },
      {
        label: "Calendar",
        href: "/admin/calendar",
        icon: Calendar,
      },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      {
        label: "Customers",
        href: "/admin/customers",
        icon: Users,
      },
      {
        label: "Drivers",
        href: "/admin/drivers",
        icon: UserCheck,
      },
      {
        label: "Vehicles",
        href: "/admin/vehicles",
        icon: Car,
      },
    ],
  },
  {
    title: "FINANCE",
    items: [
      {
        label: "Payments",
        href: "/admin/payments",
        icon: CreditCard,
      },
      {
        label: "Reports",
        href: "/admin/reports",
        icon: BarChart3,
      },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      {
        label: "Settings",
        href: "/admin/settings",
        icon: Settings,
      },
    ],
  },
];

export interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  const isItemActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin" || pathname === "/admin/dashboard";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-40 flex w-64 flex-col bg-slate-950 text-slate-300 transition-transform duration-200 ease-in-out border-r border-slate-800 lg:static lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Brand / Logo Header */}
        <div className="flex h-14 items-center justify-between px-4 border-b border-slate-800 bg-slate-950 shrink-0">
          <Link href="/admin" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-bold text-sm tracking-wider">
              PC
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-white leading-none">
                PATNA CABS
              </span>
              <span className="text-[10px] text-slate-400 font-mono mt-0.5 tracking-wider uppercase">
                Dispatch Control
              </span>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Operational Status Indicator */}
        <div className="px-4 py-2.5 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-300 font-medium text-[11px]">System Online</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
            PAT-HUB-01
          </span>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
          {NAVIGATION_SECTIONS.map((section) => (
            <div key={section.title} className="space-y-1">
              <div className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {section.title}
              </div>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = isItemActive(item.href);
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "group flex items-center justify-between px-2.5 py-2 rounded text-xs font-medium transition-colors",
                          active
                            ? "bg-blue-600 text-white font-semibold shadow-xs"
                            : "text-slate-300 hover:bg-slate-800/70 hover:text-white"
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className={cn(
                              "w-4 h-4 shrink-0 transition-colors",
                              active ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                            )}
                          />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span
                            className={cn(
                              "text-[10px] px-1.5 py-0.2 rounded font-mono font-semibold",
                              active
                                ? "bg-blue-700 text-white"
                                : "bg-slate-800 text-slate-300"
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Sidebar Footer: Quick Switch to Customer View */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/80 shrink-0">
          <Link
            href="/"
            className="flex items-center justify-between w-full px-2.5 py-2 rounded text-xs font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 hover:text-white transition-colors border border-slate-800"
          >
            <div className="flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 text-blue-400" />
              <span>Customer Portal</span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </Link>
        </div>
      </aside>
    </>
  );
}
