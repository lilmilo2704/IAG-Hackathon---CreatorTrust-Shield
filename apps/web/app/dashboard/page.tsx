import { ArrowRight, BadgeCheck, FileWarning, Radar, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Card, PageHeading } from "@/components/ui";

const workflow = [
  ["1", "Trusted registry", "Identity, accounts, sponsors, and registered content"],
  ["2", "Monitoring", "Prepared findings simulate public-platform discovery"],
  ["3", "Evidence analysis", "Registry comparison plus conceptual AI model outputs"],
  ["4", "Response and recovery", "Incident actions and insurer-review assessment"],
];

export default function DashboardPage() {
  return (
    <div>
      <PageHeading
        eyebrow="Overview"
        title="Creator identity risk command centre"
        description="CreatorTrust Shield connects trusted identity evidence, simulated monitoring, deepfake analysis, incident response, and financial-loss review in one demonstration journey."
      />

      <div className="metric-grid mb-7">
        {[
          [BadgeCheck, "1", "Verified creator", "Maya Chen / MayaTech"],
          [Radar, "4", "Prepared findings", "Across four platforms"],
          [FileWarning, "4", "Risk outcomes", "Beyond binary detection"],
          [ShieldCheck, "80%", "Demo coverage estimate", "Eligible loss calculation"],
        ].map(([Icon, value, label, detail]) => {
          const IconComponent = Icon as typeof BadgeCheck;
          return (
            <Card key={String(label)} className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-violet-50 text-[#5d52e8]">
                  <IconComponent className="h-5 w-5" />
                </div>
                <span className="text-2xl font-bold text-slate-950">{String(value)}</span>
              </div>
              <div className="font-semibold text-slate-800">{String(label)}</div>
              <div className="mt-1 text-xs text-slate-500">{String(detail)}</div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-slate-100 p-6">
            <h2 className="text-lg font-bold text-slate-950">Official demo workflow</h2>
            <p className="mt-1 text-sm text-slate-500">Each stage preserves the agreed product positioning.</p>
          </div>
          <div className="divide-y divide-slate-100">
            {workflow.map(([number, title, description]) => (
              <div key={number} className="flex gap-4 p-5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#10172b] text-sm font-bold text-white">{number}</div>
                <div>
                  <div className="font-semibold text-slate-900">{title}</div>
                  <div className="mt-1 text-sm text-slate-500">{description}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-[#171f39] to-[#28315a] p-6 text-white">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#8fe0d3]">Recommended first run</div>
          <h2 className="mt-3 text-2xl font-bold">Establish trust before detecting threats.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Begin with Maya’s registry, then run monitoring and analyse the critical fake sponsorship scenario.
          </p>
          <Link href="/registry" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-[#171f39]">
            Open trusted registry <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      </div>
    </div>
  );
}
