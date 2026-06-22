"use client";

import { ArrowRight, BrainCircuit, DatabaseZap, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

import { Badge, Button, Card, ErrorNotice, PageHeading } from "@/components/ui";
import { api } from "@/lib/api";
import { classificationClasses, humanize, riskClasses } from "@/lib/presentation";
import type { EvidenceItem, Incident } from "@/lib/types";

const progress = [
  "Extracting prepared media signals...",
  "Checking source account against the registry...",
  "Comparing content and identity fingerprints...",
  "Analysing facial and voice inconsistencies...",
  "Validating sponsorship records...",
  "Calculating authenticity and risk...",
];

function EvidenceList({ items }: { items: EvidenceItem[] }) {
  const styles = {
    positive: "border-emerald-100 bg-emerald-50/60",
    warning: "border-amber-100 bg-amber-50/60",
    danger: "border-red-100 bg-red-50/60",
    neutral: "border-slate-100 bg-slate-50",
  };
  return <div className="space-y-3">{items.map((item) => <div key={item.label} className={`rounded-xl border p-4 ${styles[item.state]}`}><div className="flex items-start justify-between gap-3"><div className="font-semibold text-slate-900">{item.label}</div><div className="text-sm font-bold text-slate-700">{item.value}</div></div><p className="mt-1 text-xs leading-5 text-slate-600">{item.explanation}</p></div>)}</div>;
}

export default function AnalysisPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [incident, setIncident] = useState<Incident | null>(null);
  const [analysing, setAnalysing] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  async function analyse() {
    setAnalysing(true); setError(""); setStep(0);
    const timer = window.setInterval(() => setStep((current) => Math.min(current + 1, progress.length - 1)), 600);
    try {
      const result = await api.analyse(id);
      await new Promise((resolve) => setTimeout(resolve, 3000));
      setIncident(result);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Analysis failed");
    } finally {
      clearInterval(timer); setAnalysing(false);
    }
  }

  return <div>
    <PageHeading eyebrow="Evidence analysis" title="Registry comparison + conceptual AI model" description="The prototype deliberately separates trusted-registry evidence from simulated deepfake-model evidence. A high face or voice match means the media represents Maya; it does not prove authenticity." actions={!incident ? <Button onClick={analyse} disabled={analysing}><BrainCircuit className="h-4 w-4" />{analysing ? "Analysing..." : "Run CreatorTrust analysis"}</Button> : undefined} />
    {error && <ErrorNotice message={`${error}. Run the monitoring scan first.`} />}

    {analysing && <Card className="p-7"><div className="flex items-center gap-4"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-50 text-[#5d52e8]"><BrainCircuit className="h-6 w-6 animate-pulse" /></div><div><div className="font-bold">CreatorTrust analysis in progress</div><div className="mt-1 text-sm text-slate-500">{progress[step]}</div></div></div><div className="mt-5 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-[#5d52e8] to-[#0f9f8f] transition-all" style={{ width: `${((step + 1) / progress.length) * 100}%` }} /></div></Card>}

    {!analysing && !incident && !error && <Card className="grid min-h-72 place-items-center p-8 text-center"><div><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-violet-50 text-[#5d52e8]"><ShieldAlert className="h-8 w-8" /></div><h2 className="mt-4 text-lg font-bold">Ready for deterministic analysis</h2><p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">The backend will select the prepared scenario by finding ID and return consistent registry, AI, classification, and risk evidence.</p></div></Card>}

    {incident && <div className="space-y-6">
      <Card className="overflow-hidden"><div className="bg-gradient-to-r from-[#171f39] to-[#3b245d] p-7 text-white"><div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"><div><div className="text-xs font-bold uppercase tracking-[0.2em] text-violet-200">Final classification</div><h2 className="mt-2 text-3xl font-bold">{humanize(incident.analysis.classification)}</h2><p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{incident.analysis.rationale}</p></div><div className="flex gap-2"><Badge className={classificationClasses(incident.analysis.classification)}>{humanize(incident.analysis.classification)}</Badge><Badge className={riskClasses(incident.analysis.risk)}>{incident.analysis.risk} risk</Badge></div></div></div><div className="metric-grid p-5">{[["Deepfake probability", incident.analysis.deepfake_probability], ["Authenticity score", incident.analysis.authenticity_score], ["Face match", incident.analysis.face_match], ["Voice match", incident.analysis.voice_match]].map(([label, value]) => <div key={String(label)} className="rounded-xl border border-slate-100 p-4"><div className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</div><div className="mt-2 text-2xl font-bold text-slate-950">{value}%</div></div>)}</div></Card>
      <div className="grid gap-6 xl:grid-cols-2"><Card className="p-6"><div className="mb-5 flex items-center gap-2"><DatabaseZap className="h-5 w-5 text-[#5d52e8]" /><div><h2 className="font-bold">Registry evidence</h2><p className="text-xs text-slate-500">Source, ownership, identity, and authorization</p></div></div><EvidenceList items={incident.analysis.registry_evidence} /></Card><Card className="p-6"><div className="mb-5 flex items-center gap-2"><BrainCircuit className="h-5 w-5 text-[#5d52e8]" /><div><h2 className="font-bold">Simulated AI evidence</h2><p className="text-xs text-slate-500">Conceptual deepfake-detection model output</p></div></div><EvidenceList items={incident.analysis.ai_evidence} /></Card></div>
      <div className="flex justify-end"><Link href={`/incidents/${incident.id}`} className="inline-flex items-center gap-2 rounded-xl bg-[#5d52e8] px-4 py-3 text-sm font-bold text-white">Open incident response <ArrowRight className="h-4 w-4" /></Link></div>
    </div>}
  </div>;
}
