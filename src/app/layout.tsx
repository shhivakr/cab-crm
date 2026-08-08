import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { OperationsProvider } from "@/context/OperationsContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PATNA CABS — Commercial Fleet & Cab Management Platform",
  description:
    "Enterprise operations dispatch, fleet management, and customer booking portal for commercial taxi & cab operations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <OperationsProvider>
          {children}
        </OperationsProvider>
      </body>
    </html>
  );
}
