"use client";

import {
  BadgeCheck,
  BellDot,
  FileWarning,
  LayoutDashboard,
  Menu,
  Radar,
  RotateCcw,
  ShieldCheck,
  ShieldHalf,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { api } from "@/lib/api";
import { Button, ConfirmationDialog, SecondaryButton, StatusBadge } from "@/components/ui";

const navigation = [
  { href: "/dashboard", label: "Dashboard", short: "Home", icon: LayoutDashboard },
  { href: "/registry", label: "Trusted registry", short: "Registry", icon: BadgeCheck },
  { href: "/monitoring", label: "Monitoring", short: "Monitor", icon: Radar },
  { href: "/analysis/finding-fake-sponsorship", label: "Threat analysis", short: "Analysis", icon: ShieldHalf },
  { href: "/incidents/finding-fake-sponsorship", label: "Incident response", short: "Incident", icon: FileWarning },
  { href: "/claims/finding-fake-sponsorship", label: "Insurance assessment", short: "Claim", icon: ShieldCheck },
];

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === href;
  const section = href.split("/")[1];
  return pathname.startsWith(`/${section}`);
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="space-y-1" aria-label="Primary navigation">
      {navigation.map((item) => {
        const active = isActive(pathname, item.href);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-sm font-semibold transition ${
              active
                ? "border-cyan-300/30 bg-cyan-300/12 text-white shadow-sm"
                : "border-transparent text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon className="h-4.5 w-4.5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-950/20">
        <ShieldCheck className="h-6 w-6" />
      </div>
      <div>
        <div className="font-bold tracking-tight text-white">CreatorTrust Shield</div>
        <div className="text-xs font-semibold text-cyan-200">Cyber-risk + insurance demo</div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [resetting, setResetting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [message, setMessage] = useState("");

  async function resetDemo() {
    setResetting(true);
    setMessage("");
    try {
      await api.reset();
      setConfirmReset(false);
      setMobileOpen(false);
      setMessage("Demo state reset");
      router.push("/dashboard");
      router.refresh();
    } catch {
      setMessage("Reset failed. Confirm the FastAPI service is running.");
    } finally {
      setResetting(false);
    }
  }

  const mobileLabel = navigation.find((item) => isActive(pathname, item.href))?.short ?? "Menu";

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col overflow-y-auto border-r border-white/10 bg-[#07111f] p-5 text-white lg:flex">
        <Brand />

        <div className="mt-4 rounded-lg border border-white/10 bg-white/6 p-3">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-cyan-400/15 text-sm font-bold text-cyan-100 ring-1 ring-cyan-300/20">
              MC
            </div>
            <div>
              <div className="text-sm font-bold">Maya Chen</div>
              <div className="text-xs text-slate-400">MayaTech protected creator</div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <StatusBadge tone="emerald">Verified</StatusBadge>
            <StatusBadge tone="cyan">3 accounts</StatusBadge>
          </div>
        </div>

        <div className="mt-4">
          <NavLinks />
        </div>

        <div className="mt-auto space-y-3 pt-4">
          <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/8 p-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-200">
              <BellDot className="h-4 w-4" /> Prototype mode
            </div>
            <p className="mt-2 text-xs leading-4 text-slate-400">
              Monitoring, fingerprints, AI evidence, external actions, and claim outcomes are deterministic simulations.
            </p>
          </div>
          {message && <div role="status" aria-live="polite" className="rounded-lg border border-white/10 bg-white/8 px-3 py-2 text-xs text-slate-300">{message}</div>}
          <SecondaryButton
            onClick={() => setConfirmReset(true)}
            className="w-full border-white/20 bg-white text-slate-950 hover:bg-slate-100"
            aria-label="Reset demo state"
          >
            <RotateCcw className="h-4 w-4" />
            Reset demo
          </SecondaryButton>
        </div>
      </aside>

      <div className="sticky top-0 z-40 border-b border-white/10 bg-[#07111f] px-4 py-3 text-white lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <Brand />
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3 text-sm font-semibold"
            aria-label="Open navigation"
          >
            <Menu className="h-4 w-4" /> {mobileLabel}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 lg:hidden">
          <div className="flex h-full w-full max-w-sm flex-col bg-[#07111f] p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between gap-3">
              <Brand />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/15"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6">
              <NavLinks onNavigate={() => setMobileOpen(false)} />
            </div>
            <div className="mt-auto space-y-4 pt-8">
              <div className="rounded-lg border border-white/10 bg-white/6 p-4 text-xs leading-5 text-slate-300">
                Maya Chen / MayaTech. Prototype data only.
              </div>
              <Button onClick={() => setConfirmReset(true)} className="w-full bg-white text-slate-950 hover:bg-slate-100" aria-label="Reset demo state">
                <RotateCcw className="h-4 w-4" /> Reset demo
              </Button>
            </div>
          </div>
        </div>
      )}

      {confirmReset && (
        <ConfirmationDialog
          title="Reset demo state?"
          description="This clears in-memory scan, analysis, mitigation, and claim progress while keeping the seeded registry and scenario data."
          confirmLabel="Reset demo"
          working={resetting}
          onCancel={() => setConfirmReset(false)}
          onConfirm={resetDemo}
        />
      )}
    </>
  );
}
