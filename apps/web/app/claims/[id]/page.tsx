"use client";

import { Calculator, ShieldCheck } from "lucide-react";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

import { Badge, Button, Card, ErrorNotice, PageHeading } from "@/components/ui";
import { api } from "@/lib/api";
import { currency, humanize } from "@/lib/presentation";
import type { ClaimAssessment, ClaimLosses } from "@/lib/types";

const initialLosses: ClaimLosses = {
  lost_sponsorship: 9000,
  demonetisation: 2500,
  legal_costs: 2000,
  takedown_costs: 500,
  investigation_costs: 750,
  crisis_communication: 250,
};

const labels: Record<keyof ClaimLosses, string> = {
  lost_sponsorship: "Lost sponsorship revenue",
  demonetisation: "Demonetisation",
  legal_costs: "Legal costs",
  takedown_costs: "Takedown costs",
  investigation_costs: "Investigation costs",
  crisis_communication: "Crisis communication",
};

export default function ClaimPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [losses, setLosses] = useState(initialLosses);
  const [assessment, setAssessment] = useState<ClaimAssessment | null>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const total = useMemo(() => Object.values(losses).reduce((sum, value) => sum + value, 0), [losses]);

  async function assess() {
    setWorking(true); setError("");
    try { setAssessment(await api.assessClaim(id, losses)); }
    catch (reason) { setError(reason instanceof Error ? reason.message : "Assessment failed"); }
    finally { setWorking(false); }
  }

  return <div>
    <PageHeading eyebrow="Cyber liability insurance" title="Financial-loss assessment" description="Compile supported losses from the analysed incident. The prototype estimates eligibility for human insurer review; it never automatically approves or pays a claim." />
    {error && <div className="mb-5"><ErrorNotice message={`${error}. Analyse the incident before assessing losses.`} /></div>}
    <div className="grid gap-6 xl:grid-cols-[1fr_.8fr]">
      <Card className="p-6"><div className="mb-5 flex items-center gap-2"><Calculator className="h-5 w-5 text-[#5d52e8]" /><h2 className="font-bold">Documented financial losses</h2></div><div className="grid gap-4 md:grid-cols-2">{(Object.keys(losses) as (keyof ClaimLosses)[]).map((key) => <label key={key} className="text-sm font-semibold text-slate-700">{labels[key]}<div className="mt-2 flex items-center rounded-xl border border-slate-200 bg-white px-3 focus-within:border-[#5d52e8]"><span className="text-slate-400">A$</span><input type="number" min="0" value={losses[key]} onChange={(event) => setLosses((current) => ({ ...current, [key]: Number(event.target.value) || 0 }))} className="w-full bg-transparent px-2 py-3 outline-none" /></div></label>)}</div><div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl bg-slate-50 p-5 sm:flex-row sm:items-center"><div><div className="text-xs font-bold uppercase tracking-wider text-slate-400">Total claimed loss</div><div className="mt-1 text-2xl font-bold">{currency(total)}</div></div><Button onClick={assess} disabled={working}><ShieldCheck className="h-4 w-4" />{working ? "Assessing..." : "Assess eligibility"}</Button></div></Card>
      <Card className="overflow-hidden">{assessment ? <><div className="bg-gradient-to-br from-[#171f39] to-[#244a55] p-6 text-white"><div className="text-xs font-bold uppercase tracking-[0.2em] text-[#8fe0d3]">Assessment outcome</div><h2 className="mt-3 text-2xl font-bold">{humanize(assessment.claim_status)}</h2><p className="mt-3 text-sm leading-6 text-slate-300">{assessment.explanation}</p></div><div className="space-y-4 p-6">{[["Incident verified", assessment.incident_verified ? "Yes" : "No"], ["Covered event", assessment.covered_event], ["Claimed loss", currency(assessment.claimed_loss)], ["Estimated eligible amount", currency(assessment.eligible_amount)]].map(([label, value]) => <div key={String(label)} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3"><span className="text-sm text-slate-500">{label}</span><span className="text-right text-sm font-bold text-slate-900">{value}</span></div>)}<Badge className="border-amber-200 bg-amber-50 text-amber-800">Human insurer review required</Badge></div></> : <div className="grid min-h-full place-items-center p-8 text-center"><div><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-violet-50 text-[#5d52e8]"><ShieldCheck className="h-8 w-8" /></div><h2 className="mt-4 text-lg font-bold">Ready for assessment</h2><p className="mt-2 text-sm leading-6 text-slate-500">Enter or review loss values, then compile the incident for insurer review.</p></div></div>}</Card>
    </div>
  </div>;
}
