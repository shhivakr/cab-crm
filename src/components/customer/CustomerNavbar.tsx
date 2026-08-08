"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Car,
  Menu,
  X,
  Phone,
  User,
  LayoutDashboard,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CustomerNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Airport Transfers", href: "/#airport-transfers" },
    { label: "Outstation", href: "/#outstation-travel" },
    { label: "Fleet", href: "/#fleet" },
    { label: "Corporate", href: "/#corporate-travel" },
    { label: "Why Us", href: "/#why-choose-us" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-200",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-xs border-b border-slate-200"
          : "bg-white border-b border-slate-200"
      )}
    >
      {/* Top Dispatch & Support Bar */}
      <div className="bg-slate-900 px-4 py-1.5 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
            <span className="font-medium text-white text-[11px]">
              24/7 Patna Airport & Bihar Outstation Fleet Available
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-[11px] text-slate-300">
            <div className="flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-slate-400" />
              <span>Dispatch Desk: +91 94310 12345</span>
            </div>
            <Link
              href="/admin"
              className="text-slate-400 hover:text-white flex items-center gap-1 font-medium transition-colors border-l border-slate-700 pl-3"
            >
              <LayoutDashboard className="w-3 h-3" />
              <span>Admin CRM</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Company Logo / Name */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-md bg-slate-900 text-white flex items-center justify-center font-bold text-sm shadow-xs group-hover:bg-slate-800 transition-colors">
            <Car className="w-5 h-5 text-blue-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-slate-900 leading-none">
              PATNA CABS
            </span>
            <span className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase mt-0.5">
              Commercial Fleet & Rental
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  active
                    ? "text-blue-600 font-semibold bg-blue-50/60"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link href="/customer/bookings">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<CalendarCheck className="w-4 h-4 text-slate-500" />}
              className="text-slate-700 hover:text-slate-900 text-xs font-semibold"
            >
              My Bookings
            </Button>
          </Link>
          <Link href="/customer">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<User className="w-3.5 h-3.5 text-slate-500" />}
              className="text-xs font-semibold"
            >
              Account
            </Button>
          </Link>
          <Link href="/book">
            <Button variant="accent" size="sm" className="font-semibold shadow-xs">
              Book a Cab
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger & Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/book">
            <Button variant="accent" size="sm" className="text-xs px-3">
              Book
            </Button>
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:bg-slate-100 rounded-md border border-slate-200"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "block px-3 py-2 text-sm font-medium rounded-md",
                isActive(link.href)
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : "text-slate-700 hover:bg-slate-50"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/customer/bookings"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-md"
            >
              <CalendarCheck className="w-4 h-4 text-slate-400" />
              <span>Track My Bookings</span>
            </Link>
            <Link
              href="/customer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-md"
            >
              <User className="w-4 h-4 text-slate-400" />
              <span>Customer Portal & Profile</span>
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-md"
            >
              <LayoutDashboard className="w-4 h-4 text-slate-400" />
              <span>Admin Operations CRM</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
