import { ArrowRight, BadgeCheck, Banknote, CircleAlert, FileVideo, Globe2, Radar, ShieldCheck, Siren, TrendingUp, Users } from "lucide-react";
import Link from "next/link";

import {
  Card,
  ClassificationBadge,
  MetricCard,
  PageContainer,
  PageHeading,
  RiskBadge,
  SectionHeading,
  StatusBadge,
  Timeline,
} from "@/components/ui";
import { currency } from "@/lib/presentation";
import type { Classification, RiskLevel } from "@/lib/types";

const findings: {
  title: string;
  source: string;
  classification: Classification;
  risk: RiskLevel;
  time: string;
}[] = [
  {
    title: "MayaTech reveals her guaranteed crypto strategy",
    source: "TikTok / @MayaTechRewards",
    classification: "LIKELY_DEEPFAKE",
    risk: "CRITICAL",
    time: "01:05",
  },
  {
    title: "MayaTech NovaPhone review - full clip",
    source: "Facebook / TechClipsDaily",
    classification: "UNAUTHORIZED_REUPLOAD",
    risk: "MEDIUM",
    time: "00:48",
  },
  {
    title: "Important announcement from Maya",
    source: "Instagram / @MayaTech_Official2026",
    classification: "SUSPICIOUS",
    risk: "MEDIUM",
    time: "00:56",
  },
];

const riskDistribution = [
  { label: "Low", value: 1, className: "bg-emerald-500" },
  { label: "Medium", value: 2, className: "bg-amber-500" },
  { label: "High", value: 0, className: "bg-orange-500" },
  { label: "Critical", value: 1, className: "bg-red-500" },
];

export default function DashboardPage() {
  return (
    <PageContainer>
      <PageHeading
        eyebrow="Command centre"
        title="Creator identity risk dashboard"
        description="A registry-led operating view for creator identity protection, simulated public-platform monitoring, evidence analysis, incident response, and insurer-review assessment."
        actions={
          <Link href="/monitoring" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700">
            <Radar className="h-4 w-4" />
            Run monitoring scan
          </Link>
        }
      />

      <Card className="overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1.15fr_.85fr]">
          <div className="subtle-grid flex flex-col justify-between gap-8 bg-[#081424] p-6 text-white md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center">
              <div className="grid h-20 w-20 place-items-center rounded-xl bg-cyan-400/15 text-2xl font-bold text-cyan-100 ring-1 ring-cyan-300/20">
                MC
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-bold">Maya Chen</h2>
                  <StatusBadge tone="emerald">Verified creator</StatusBadge>
                </div>
                <p className="mt-1 text-sm font-semibold text-cyan-100">MayaTech / consumer technology creator</p>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                  Protected identity profile with official accounts, sponsors, original media, simulated fingerprints, and face/voice references.
                </p>
              </div>
            </div>
            <div className="grid gap-4 xl:grid-cols-[.9fr_1.1fr]">
              <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/10 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
                  <ShieldCheck className="h-4 w-4" /> Protection status
                </div>
                <div className="mt-4 text-3xl font-bold">Registry verified</div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Identity, sponsors, accounts, and original content are registered before public-platform monitoring begins.
                </p>
              </div>
              <div className="rounded-lg border border-red-300/25 bg-red-500/10 p-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-red-100">
                  <TrendingUp className="h-4 w-4" /> Active exposure
                </div>
                <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="text-3xl font-bold">$15,000</div>
                    <div className="mt-1 text-sm text-red-100">estimated impact in the critical fake-sponsorship scenario</div>
                  </div>
                  <Link href="/analysis/finding-fake-sponsorship" className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-bold text-slate-950">
                    Review threat <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 md:p-8">
            <SectionHeading
              title="Demo workflow status"
              description="The prototype demonstrates the full journey without real crawling, model inference, or automatic insurance approval."
            />
            <Timeline
              items={[
                { title: "Creator registration", description: "Seeded MayaTech creator profile is verified.", complete: true },
                { title: "Trusted registry", description: "Accounts, sponsors, content, and simulated fingerprints are available.", complete: true },
                { title: "Monitoring scan", description: "Prepared findings are loaded deterministically.", complete: true },
                { title: "Analysis and response", description: "Run a scenario to produce evidence, actions, and claim review.", complete: false },
              ]}
            />
          </div>
        </div>
      </Card>

      <div className="metric-grid">
        <MetricCard icon={<Users className="h-5 w-5" />} label="Registered accounts" value="3" detail="YouTube, TikTok, Instagram" tone="cyan" />
        <MetricCard icon={<FileVideo className="h-5 w-5" />} label="Original content" value="3" detail="SHA-256, video/audio fingerprints" />
        <MetricCard icon={<Globe2 className="h-5 w-5" />} label="Monitoring coverage" value="6" detail="Account, content, sponsor, announcement, and AI-media checks" tone="slate" />
        <MetricCard icon={<Siren className="h-5 w-5" />} label="Active threats" value="3" detail="Medium to critical findings in prepared scan" tone="amber" />
      </div>

      <div className="metric-grid">
        <MetricCard icon={<CircleAlert className="h-5 w-5" />} label="Critical incidents" value="1" detail="Fake sponsorship using cloned identity" tone="red" />
        <MetricCard icon={<Banknote className="h-5 w-5" />} label="Protected exposure" value={currency(15000)} detail="Estimated financial impact for critical scenario" tone="cyan" />
        <MetricCard icon={<ShieldCheck className="h-5 w-5" />} label="Insurer review status" value="Ready" detail="Strongest positive outcome remains eligible for review" tone="emerald" />
        <MetricCard icon={<BadgeCheck className="h-5 w-5" />} label="Deterministic scenarios" value="4" detail="Authentic, reupload, suspicious, likely deepfake" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-6">
            <SectionHeading
              title="Recent threat activity"
              description="Prepared monitoring findings prove the product is more than a binary deepfake detector."
            />
          </div>
          <div className="divide-y divide-slate-100">
            {findings.map((finding) => (
              <div key={finding.title} className="grid gap-4 p-5 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{finding.time}</span>
                    <span className="text-xs text-slate-400">{finding.source}</span>
                  </div>
                  <h3 className="mt-2 font-bold text-slate-950">{finding.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <ClassificationBadge classification={finding.classification} />
                  <RiskBadge risk={finding.risk} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeading title="Risk distribution" description="Four seeded findings across the required deterministic classifications." />
          <div className="space-y-4">
            {riskDistribution.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="font-semibold text-slate-700">{item.label}</span>
                  <span className="font-bold text-slate-950">{item.value}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${item.className}`} style={{ width: `${Math.max(item.value, 0.2) * 25}%` }} />
                </div>
              </div>
            ))}
          </div>
          <Link href="/monitoring" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50">
            Review monitoring findings <ArrowRight className="h-4 w-4" />
          </Link>
        </Card>
      </div>
    </PageContainer>
  );
}
