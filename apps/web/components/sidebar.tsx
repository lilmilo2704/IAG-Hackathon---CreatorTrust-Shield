"use client";

import {
  BadgeCheck,
  FileWarning,
  LayoutDashboard,
  Radar,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

import { api } from "@/lib/api";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/registry", label: "Trusted registry", icon: BadgeCheck },
  { href: "/monitoring", label: "Monitoring", icon: Radar },
  { href: "/incidents/finding-fake-sponsorship", label: "Incident response", icon: FileWarning },
  { href: "/claims/finding-fake-sponsorship", label: "Claim assessment", icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [resetting, setResetting] = useState(false);

  async function resetDemo() {
    setResetting(true);
    try {
      await api.reset();
      router.push("/dashboard");
      router.refresh();
    } catch {
      alert("Could not reset the demo. Confirm the FastAPI service is running.");
    } finally {
      setResetting(false);
    }
  }

  return (
    <aside className="flex min-h-screen w-full flex-col border-r border-slate-200 bg-[#10172b] p-5 text-white lg:fixed lg:w-72">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#756bf5] to-[#20b8a6] shadow-lg">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <div>
          <div className="font-bold tracking-tight">CreatorTrust</div>
          <div className="text-sm text-slate-400">Shield prototype</div>
        </div>
      </div>

      <nav className="space-y-1.5">
        {navigation.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${active ? "bg-white/12 text-white" : "text-slate-400 hover:bg-white/6 hover:text-white"}`}
            >
              <Icon className="h-4.5 w-4.5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4 pt-8">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#8fe0d3]">Prototype disclosure</div>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Monitoring, fingerprints, AI scores, actions, and insurance outputs are simulated.
          </p>
        </div>
        <button
          onClick={resetDemo}
          disabled={resetting}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/8 disabled:opacity-50"
        >
          <RotateCcw className="h-4 w-4" />
          {resetting ? "Resetting..." : "Reset demo"}
        </button>
      </div>
    </aside>
  );
}
