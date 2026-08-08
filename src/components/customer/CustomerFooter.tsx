import React from "react";
import Link from "next/link";
import { Car, Phone, Mail, MapPin, ShieldCheck, Clock, CheckCircle2 } from "lucide-react";

export function CustomerFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-900 text-slate-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                <Car className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-white text-base tracking-tight">
                PATNA CABS
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Professional commercial taxi and outstation cab services operating across Patna, Bihar, and intercity corridors with verified chauffeurs and clean, sanitized fleet.
            </p>
            <div className="space-y-1 text-[11px] text-slate-400">
              <div>Commercial Fleet Reg: <span className="text-slate-300 font-mono">BR-01-COMM-2026</span></div>
              <div>GSTIN: <span className="text-slate-300 font-mono">10AAECP1234F1Z5</span></div>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/book?tripType=Airport" className="hover:text-white transition-colors">
                  Airport Transfers (PAT)
                </Link>
              </li>
              <li>
                <Link href="/book?tripType=Outstation" className="hover:text-white transition-colors">
                  Outstation Travel (Bihar & Beyond)
                </Link>
              </li>
              <li>
                <Link href="/book?tripType=Local" className="hover:text-white transition-colors">
                  Local Patna Hourly Rental
                </Link>
              </li>
              <li>
                <Link href="/#corporate-travel" className="hover:text-white transition-colors">
                  Corporate Mobility Solutions
                </Link>
              </li>
              <li>
                <Link href="/#fleet" className="hover:text-white transition-colors">
                  Innova Crysta & Tempo Traveller Fleet
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Policies Column */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              Support & Policies
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li>
                <Link href="/customer/bookings" className="hover:text-white transition-colors">
                  My Bookings & Trip Sheets
                </Link>
              </li>
              <li>
                <Link href="/customer/profile" className="hover:text-white transition-colors">
                  Passenger Account & Billing
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-white transition-colors">
                  Booking Process & How It Works
                </Link>
              </li>
              <li>
                <span className="text-slate-400">Transparent Fare & Toll Policy</span>
              </li>
              <li>
                <span className="text-slate-400">Free Cancellation (up to 2 hrs before)</span>
              </li>
              <li>
                <Link href="/admin" className="hover:text-blue-400 text-slate-400 flex items-center gap-1">
                  <span>Central Dispatch Operations Desk</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* 24/7 Dispatch Contact Desk */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
              24/7 Control Desk
            </h4>
            <div className="space-y-2.5 text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Near Gate No. 2, Patna Airport Road, Sheikhpura, Patna, Bihar - 800014</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-slate-200 font-medium">+91 94310 12345 / 0612-2550123</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>dispatch@patnacabs.com</span>
              </div>
              <div className="flex items-center gap-2 pt-2 border-t border-slate-800 text-[11px] text-emerald-400">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>GPS Live Tracked • Commercial Yellow Plates</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <p>© 2026 Patna Cabs Commercial Operations Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Patna • Gaya • Rajgir • Muzaffarpur • Darbhanga</span>
            <Link href="/admin" className="hover:text-slate-200">
              Admin CRM
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
