import type { Classification, RiskLevel } from "@/lib/types";

export function humanize(value: string): string {
  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function riskClasses(risk: RiskLevel): string {
  const classes: Record<RiskLevel, string> = {
    LOW: "border-emerald-200 bg-emerald-50 text-emerald-700",
    MEDIUM: "border-amber-200 bg-amber-50 text-amber-700",
    HIGH: "border-orange-200 bg-orange-50 text-orange-700",
    CRITICAL: "border-red-200 bg-red-50 text-red-700",
  };
  return classes[risk];
}

export function classificationClasses(classification: Classification): string {
  const classes: Record<Classification, string> = {
    AUTHENTIC: "border-emerald-200 bg-emerald-50 text-emerald-700",
    UNAUTHORIZED_REUPLOAD: "border-amber-200 bg-amber-50 text-amber-700",
    SUSPICIOUS: "border-violet-200 bg-violet-50 text-violet-700",
    LIKELY_DEEPFAKE: "border-red-200 bg-red-50 text-red-700",
  };
  return classes[classification];
}

export function currency(value: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function claimStatusLabel(status: string): string {
  if (status === "ELIGIBLE_FOR_REVIEW") {
    return "Eligible for insurer review";
  }
  return humanize(status);
}
