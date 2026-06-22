"use client";

import { ArrowRight, Radar, ScanSearch } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Badge, Button, Card, ErrorNotice, PageHeading } from "@/components/ui";
import { api } from "@/lib/api";
import { classificationClasses, humanize, riskClasses } from "@/lib/presentation";
import type { MonitoringFinding } from "@/lib/types";

const scanSteps = [
  "Matching creator names and account variations...",
  "Checking prepared public-platform records...",
  "Comparing content and sponsorship indicators...",
  "Prioritising findings for analysis...",
];

export default function MonitoringPage() {
  const [findings, setFindings] = useState<MonitoringFinding[]>([]);
  const [scanning, setScanning] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    api.findings().then(setFindings).catch(() => undefined);
  }, []);

  async function runScan() {
    setScanning(true);
    setError("");
    setFindings([]);
    setStep(0);
    const timer = window.setInterval(() => setStep((current) => Math.min(current + 1, scanSteps.length - 1)), 650);
    try {
      const result = await api.scan();
      await new Promise((resolve) => setTimeout(resolve, 2200));
      setFindings(result);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Monitoring scan failed");
    } finally {
      clearInterval(timer);
      setScanning(false);
    }
  }

  return (
    <div>
      <PageHeading
        eyebrow="Public-platform monitoring"
        title="Find identity abuse before it spreads"
        description="This demonstration scan loads prepared findings from local data. A production system would replace this mock boundary with compliant monitoring integrations."
        actions={<Button onClick={runScan} disabled={scanning}><Radar className="h-4 w-4" />{scanning ? "Scanning..." : findings.length ? "Run scan again" : "Run monitoring scan"}</Button>}
      />

      {error && <div className="mb-5"><ErrorNotice message={`${error}. Confirm the backend is running.`} /></div>}

      {scanning && (
        <Card className="mb-6 overflow-hidden p-6">
          <div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-50 text-[#5d52e8]"><ScanSearch className="h-6 w-6 animate-pulse" /></div><div><div className="font-bold">CreatorTrust monitoring is scanning</div><div className="mt-1 text-sm text-slate-500">{scanSteps[step]}</div></div></div>
          <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full animate-pulse rounded-full bg-gradient-to-r from-[#5d52e8] to-[#0f9f8f]" style={{ width: `${25 + step * 25}%` }} /></div>
        </Card>
      )}

      {!scanning && findings.length === 0 && (
        <Card className="grid min-h-72 place-items-center p-8 text-center">
          <div><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-violet-50 text-[#5d52e8]"><Radar className="h-8 w-8" /></div><h2 className="mt-4 text-lg font-bold">No scan results loaded</h2><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">Run the prepared monitoring scan to discover four scenarios across authentic content, redistribution, impersonation, and deepfake risk.</p></div>
        </Card>
      )}

      {!scanning && findings.length > 0 && (
        <div className="grid gap-5 xl:grid-cols-2">
          {findings.map((finding) => (
            <Card key={finding.id} className="overflow-hidden">
              <div className={`h-2 ${finding.expected_risk === "CRITICAL" ? "bg-red-500" : finding.expected_risk === "LOW" ? "bg-emerald-500" : "bg-amber-400"}`} />
              <div className="p-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><Badge className="border-slate-200 bg-slate-50 text-slate-700">{finding.platform}</Badge><Badge className={riskClasses(finding.expected_risk)}>{finding.expected_risk} risk</Badge></div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">{finding.account_name}</div>
                <h2 className="mt-2 text-lg font-bold text-slate-950">{finding.content_title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{finding.summary}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <Badge className={classificationClasses(finding.expected_classification)}>{humanize(finding.expected_classification)}</Badge>
                  <Link href={`/analysis/${finding.id}`} className="inline-flex items-center gap-2 text-sm font-bold text-[#5d52e8]">Analyse finding <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
