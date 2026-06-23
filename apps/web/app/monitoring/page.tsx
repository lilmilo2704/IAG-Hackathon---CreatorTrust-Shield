"use client";

import {
  ArrowRight,
  BadgeAlert,
  Bot,
  Megaphone,
  Radar,
  ScanSearch,
  ShieldQuestion,
  UserRoundSearch,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  Button,
  Card,
  ClassificationBadge,
  EmptyState,
  ErrorNotice,
  MetricCard,
  PageContainer,
  PageHeading,
  RiskBadge,
  SectionHeading,
  StatusBadge,
} from "@/components/ui";
import { api } from "@/lib/api";
import type { MonitoringFinding } from "@/lib/types";

const scanSteps = [
  "Checking similar usernames and fake account patterns...",
  "Matching registered media against prepared reupload records...",
  "Reviewing sponsor and announcement statements against the registry...",
  "Scoring suspicious AI-generated content indicators...",
  "Prioritising findings for CreatorTrust analysis...",
];

const coverage = [
  { label: "Similar usernames", icon: <UserRoundSearch className="h-5 w-5" /> },
  { label: "Fake accounts", icon: <BadgeAlert className="h-5 w-5" /> },
  { label: "Unauthorized reuploads", icon: <Video className="h-5 w-5" /> },
  { label: "Fake sponsorships", icon: <Megaphone className="h-5 w-5" /> },
  { label: "Fake announcements", icon: <ShieldQuestion className="h-5 w-5" /> },
  { label: "Suspicious AI media", icon: <Bot className="h-5 w-5" /> },
];

function categoryFor(finding: MonitoringFinding) {
  if (finding.id.includes("sponsorship")) return "Fake sponsorship + suspicious AI media";
  if (finding.id.includes("reupload")) return "Unauthorized reupload";
  if (finding.id.includes("suspicious")) return "Similar username + fake announcement";
  return "Official source verification";
}

export default function MonitoringPage() {
  const [findings, setFindings] = useState<MonitoringFinding[]>([]);
  const [scanning, setScanning] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    api.findings().then(setFindings).catch(() => undefined);
  }, []);

  async function runScan() {
    if (scanning) return;
    setScanning(true);
    setError("");
    setFindings([]);
    setStep(0);
    const timer = window.setInterval(() => setStep((current) => Math.min(current + 1, scanSteps.length - 1)), 420);
    try {
      const result = await api.scan();
      await new Promise((resolve) => setTimeout(resolve, 1700));
      setFindings(result);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Monitoring scan failed");
    } finally {
      clearInterval(timer);
      setScanning(false);
    }
  }

  const criticalCount = findings.filter((finding) => finding.expected_risk === "CRITICAL").length;
  const mediumCount = findings.filter((finding) => finding.expected_risk === "MEDIUM").length;

  return (
    <PageContainer>
      <PageHeading
        breadcrumb="Dashboard / Monitoring"
        eyebrow="Public-platform monitoring"
        title="Prepared monitoring scan"
        description="The prototype loads deterministic local findings that represent public-platform monitoring for impersonation, reuploads, fake sponsorships, fake announcements, and suspicious AI-generated content."
        actions={
          <Button onClick={runScan} disabled={scanning} aria-busy={scanning}>
            <Radar className="h-4 w-4" />
            {scanning ? "Scanning..." : findings.length ? "Run scan again" : "Run monitoring scan"}
          </Button>
        }
      />

      {error && <ErrorNotice message={`${error}. Confirm the backend is running.`} />}

      <div className="metric-grid">
        <MetricCard icon={<Radar className="h-5 w-5" />} label="Prepared findings" value={findings.length || 4} detail="Seeded local records, not live crawling" tone="cyan" />
        <MetricCard icon={<BadgeAlert className="h-5 w-5" />} label="Critical findings" value={criticalCount} detail="Fake sponsorship deepfake scenario" tone={criticalCount ? "red" : "slate"} />
        <MetricCard icon={<ShieldQuestion className="h-5 w-5" />} label="Medium findings" value={mediumCount} detail="Reupload and inconclusive account risk" tone="amber" />
        <MetricCard icon={<Bot className="h-5 w-5" />} label="Deterministic model path" value="4" detail="Required classifications preserved" />
      </div>

      <Card className="p-6">
        <SectionHeading
          title="Monitoring coverage"
          description="These categories are simulated for the hackathon prototype and map to replaceable monitoring-service boundaries."
          actions={<StatusBadge tone="cyan">Local seeded data</StatusBadge>}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {coverage.map((item) => (
            <div key={item.label} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-indigo-600 shadow-sm">{item.icon}</div>
              <div className="text-sm font-semibold text-slate-800">{item.label}</div>
            </div>
          ))}
        </div>
      </Card>

      {scanning && (
        <Card className="overflow-hidden p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-indigo-50 text-indigo-600">
              <ScanSearch className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <div className="font-bold text-slate-950">CreatorTrust monitoring scan running</div>
              <div className="mt-1 text-sm text-slate-500">{scanSteps[step]}</div>
            </div>
          </div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${((step + 1) / scanSteps.length) * 100}%` }} />
          </div>
        </Card>
      )}

      {!scanning && findings.length === 0 && (
        <EmptyState
          icon={<Radar className="h-8 w-8" />}
          title="No scan results loaded"
          description="Run the prepared scan to load the four deterministic findings and continue to registry comparison plus simulated AI analysis."
        />
      )}

      {!scanning && findings.length > 0 && (
        <Card className="overflow-hidden">
          <div className="border-b border-slate-200 p-6">
            <SectionHeading
              title="Suspicious-content queue"
              description="Each finding can be sent to threat analysis, where registry evidence and conceptual AI evidence remain separate."
            />
          </div>
          <div className="grid gap-0 xl:grid-cols-2">
            {findings.map((finding) => (
              <div key={finding.id} className="border-b border-slate-100 p-6 odd:xl:border-r">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <StatusBadge tone="slate">{finding.platform}</StatusBadge>
                  <RiskBadge risk={finding.expected_risk} />
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">{finding.account_name}</div>
                <h2 className="mt-2 text-lg font-bold text-slate-950">{finding.content_title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{finding.summary}</p>
                <div className="mt-4 grid gap-3 rounded-lg bg-slate-50 p-4 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-500">Monitoring signal</span>
                    <span className="text-right font-semibold text-slate-900">{categoryFor(finding)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-slate-500">Detected at</span>
                    <span className="font-semibold text-slate-900">{new Date(finding.detected_at).toLocaleString("en-AU")}</span>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <ClassificationBadge classification={finding.expected_classification} />
                  <Link href={`/analysis/${finding.id}`} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700">
                    Analyse finding <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </PageContainer>
  );
}
