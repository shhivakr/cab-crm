import React from "react";
import Link from "next/link";
import { Car, Phone, Mail, MapPin, ShieldCheck } from "lucide-react";

export function CustomerFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white text-slate-600 text-xs">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                <Car className="w-4 h-4 text-blue-400" />
              </div>
              <span className="font-bold text-slate-900 text-sm tracking-tight">
                PATNA CABS
              </span>
            </div>
            <p className="text-slate-500 leading-relaxed">
              Professional commercial taxi & outstation cab services operating across Patna, Bihar, and intercity routes with verified chauffeurs and clean sanitized vehicles.
            </p>
            <div className="pt-1 text-[11px] text-slate-400 font-mono">
              GSTIN: 10AAECP1234F1Z5
            </div>
          </div>

          {/* Popular Outstation Routes */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
              Popular Outstation Routes
            </h4>
            <ul className="space-y-1.5 text-slate-500">
              <li>
                <Link href="/book" className="hover:text-slate-900 transition-colors">
                  Patna to Gaya / Bodh Gaya Cabs
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-slate-900 transition-colors">
                  Patna to Muzaffarpur Cabs
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-slate-900 transition-colors">
                  Patna to Rajgir / Nalanda Cabs
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-slate-900 transition-colors">
                  Patna to Darbhanga Airport Cabs
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-slate-900 transition-colors">
                  Patna to Varanasi Outstation
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Services */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
              Fleet & Services
            </h4>
            <ul className="space-y-1.5 text-slate-500">
              <li>
                <Link href="/book" className="hover:text-slate-900 transition-colors">
                  Airport Pickup & Drop (PAT)
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-slate-900 transition-colors">
                  Sedan Fleet (Dzire / Etios)
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-slate-900 transition-colors">
                  SUV Fleet (Ertiga / Innova Crysta)
                </Link>
              </li>
              <li>
                <Link href="/customer/bookings" className="hover:text-slate-900 transition-colors">
                  Track Booking / Download Invoice
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-slate-900 transition-colors">
                  Operations Dispatch Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Control Desk */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-wider">
              24/7 Dispatch Control
            </h4>
            <div className="space-y-2 text-slate-500">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Near Gate No. 2, Patna Airport Road, Sheikhpura, Patna - 800014</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span>+91 94310 12345 / 0612-2550123</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <span>dispatch@patnacabs.com</span>
              </div>
              <div className="flex items-center gap-1.5 pt-2 text-[11px] text-emerald-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Commercial Permit & GPS Equipped</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-[11px]">
          <p>© {new Date().getFullYear()} Patna Cabs Commercial Operations Ltd. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/book" className="hover:text-slate-600">Tariff Policy</Link>
            <Link href="/customer" className="hover:text-slate-600">Customer Terms</Link>
            <Link href="/admin" className="hover:text-slate-600">Employee Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
