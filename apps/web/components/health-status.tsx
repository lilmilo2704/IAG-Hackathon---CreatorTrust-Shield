"use client";

import { CircleCheck, CircleX } from "lucide-react";
import { useEffect, useState } from "react";

import { api } from "@/lib/api";

export function HealthStatus() {
  const [healthy, setHealthy] = useState<boolean | null>(null);

  useEffect(() => {
    api.health().then(() => setHealthy(true)).catch(() => setHealthy(false));
  }, []);

  if (healthy === null) {
    return <span className="text-xs text-slate-500">Checking API...</span>;
  }

  return healthy ? (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
      <CircleCheck className="h-4 w-4" /> API connected
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
      <CircleX className="h-4 w-4" /> API unavailable
    </span>
  );
}
