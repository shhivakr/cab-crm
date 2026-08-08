import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "neutral" | "success" | "warning" | "danger" | "info" | "primary" | "purple" | "outline";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({
  className,
  variant = "neutral",
  size = "md",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
    danger: "bg-rose-50 text-rose-700 border-rose-200",
    info: "bg-blue-50 text-blue-700 border-blue-200",
    primary: "bg-slate-900 text-white border-slate-900",
    purple: "bg-purple-50 text-purple-700 border-purple-200",
    outline: "bg-transparent text-slate-600 border-slate-300",
  };

  const dotColors = {
    neutral: "bg-slate-400",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-rose-500",
    info: "bg-blue-500",
    primary: "bg-white",
    purple: "bg-purple-500",
    outline: "bg-slate-400",
  };

  const sizeStyles = {
    sm: "text-[11px] px-1.5 py-0.5 font-medium gap-1",
    md: "text-xs px-2 py-0.5 font-medium gap-1.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded border font-medium leading-none tracking-tight",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full shrink-0", dotColors[variant])}
        />
      )}
      {children}
    </span>
  );
}

export type DomainStatus =
  | "PENDING"
  | "CONFIRMED"
  | "DISPATCHED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "AVAILABLE"
  | "ON_TRIP"
  | "MAINTENANCE"
  | "INACTIVE"
  | "ON_DUTY"
  | "OFF_DUTY"
  | "PAID"
  | "UNPAID"
  | "PARTIAL";

export function StatusBadge({
  status,
  size = "md",
  className,
}: {
  status: DomainStatus | string;
  size?: "sm" | "md";
  className?: string;
}) {
  const normalized = status.toUpperCase();

  switch (normalized) {
    case "CONFIRMED":
    case "COMPLETED":
    case "AVAILABLE":
    case "ON_DUTY":
    case "PAID":
      return (
        <Badge variant="success" size={size} dot className={className}>
          {formatStatusLabel(normalized)}
        </Badge>
      );

    case "DISPATCHED":
    case "IN_PROGRESS":
    case "ON_TRIP":
      return (
        <Badge variant="info" size={size} dot className={className}>
          {formatStatusLabel(normalized)}
        </Badge>
      );

    case "PENDING":
    case "UNPAID":
    case "PARTIAL":
      return (
        <Badge variant="warning" size={size} dot className={className}>
          {formatStatusLabel(normalized)}
        </Badge>
      );

    case "CANCELLED":
    case "MAINTENANCE":
      return (
        <Badge variant="danger" size={size} dot className={className}>
          {formatStatusLabel(normalized)}
        </Badge>
      );

    case "INACTIVE":
    case "OFF_DUTY":
    default:
      return (
        <Badge variant="neutral" size={size} dot className={className}>
          {formatStatusLabel(normalized)}
        </Badge>
      );
  }
}

function formatStatusLabel(status: string): string {
  switch (status) {
    case "IN_PROGRESS":
      return "In Progress";
    case "ON_TRIP":
      return "On Trip";
    case "ON_DUTY":
      return "On Duty";
    case "OFF_DUTY":
      return "Off Duty";
    case "PENDING":
      return "Pending";
    case "CONFIRMED":
      return "Confirmed";
    case "DISPATCHED":
      return "Dispatched";
    case "COMPLETED":
      return "Completed";
    case "CANCELLED":
      return "Cancelled";
    case "AVAILABLE":
      return "Available";
    case "MAINTENANCE":
      return "Maintenance";
    case "INACTIVE":
      return "Inactive";
    case "PAID":
      return "Paid";
    case "UNPAID":
      return "Unpaid";
    case "PARTIAL":
      return "Partial";
    default:
      return status;
  }
}
