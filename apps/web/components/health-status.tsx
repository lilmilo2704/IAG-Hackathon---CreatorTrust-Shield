"use client";

import { CircleCheck, CircleDashed, CircleX, RotateCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { api } from "@/lib/api";

type HealthState = "checking" | "connected" | "unavailable";

export function HealthStatus() {
  const [state, setState] = useState<HealthState>("checking");
  const [checking, setChecking] = useState(false);

  const check = useCallback(async () => {
    setChecking(true);
    try {
      await api.health();
      setState("connected");
    } catch {
      setState("unavailable");
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    check();
    const timer = window.setInterval(check, 15000);
    return () => window.clearInterval(timer);
  }, [check]);

  if (state === "checking") {
    return (
      <span role="status" aria-live="polite" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-500">
        <CircleDashed className="h-4 w-4 animate-spin" /> Checking API
      </span>
    );
  }

  if (state === "connected") {
    return (
      <button
        type="button"
        onClick={check}
        disabled={checking}
        className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 disabled:opacity-60"
        aria-label="API connected. Recheck backend status"
      >
        {checking ? <RotateCw className="h-4 w-4 animate-spin" /> : <CircleCheck className="h-4 w-4" />}
        API connected
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={check}
      disabled={checking}
      className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:opacity-60"
      aria-label="API unavailable. Retry backend status check"
    >
      {checking ? <RotateCw className="h-4 w-4 animate-spin" /> : <CircleX className="h-4 w-4" />}
      API unavailable
    </button>
  );
}
