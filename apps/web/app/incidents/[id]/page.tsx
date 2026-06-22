"use client";

import { BellRing, CheckCircle2, FileDown, Gavel, HandCoins, Megaphone } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import { Badge, Card, ErrorNotice, LoadingBlock, PageHeading, SecondaryButton } from "@/components/ui";
import { api } from "@/lib/api";
import { currency, humanize, riskClasses } from "@/lib/presentation";
import type { Incident } from "@/lib/types";

const actions = [
  ["evidence-package", "Generate evidence package", FileDown],
  ["takedown-request", "Prepare takedown request", Gavel],
  ["notify-sponsor", "Prepare sponsor notification", Megaphone],
  ["incident-response", "Start incident response", BellRing],
  ["escalate-insurer", "Escalate to insurer", HandCoins],
] as const;

export default function IncidentPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [incident, setIncident] = useState<Incident | null>(null);
  const [error, setError] = useState("");
  const [working, setWorking] = useState("");

  useEffect(() => { api.incident(id).then(setIncident).catch((reason: Error) => setError(reason.message)); }, [id]);

  async function perform(actionName: string) {
    setWorking(actionName);
    try {
      await api.action(id, actionName);
      setIncident(await api.incident(id));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Action failed");
    } finally { setWorking(""); }
  }

  if (error && !incident) return <div><ErrorNotice message={`${error}. Analyse this finding before opening incident response.`} /><Link href={`/analysis/${id}`} className="mt-4 inline-block text-sm font-bold text-[#5d52e8]">Return to analysis</Link></div>;
  if (!incident) return <LoadingBlock label="Loading incident evidence..." />;

  return <div>
    <PageHeading eyebrow="Incident response" title={incident.finding.content_title} description="Evidence, impact, and mitigation workflow for a verified or suspected identity-abuse event." actions={<Badge className={riskClasses(incident.analysis.risk)}>{incident.analysis.risk} risk</Badge>} />
    {error && <div className="mb-5"><ErrorNotice message={error} /></div>}
    <div className="metric-grid mb-6">{[["Incident status", humanize(incident.status)], ["Estimated reach", incident.estimated_reach.toLocaleString()], ["Estimated impact", currency(incident.estimated_financial_impact)], ["Completed actions", `${incident.completed_actions.length} / ${actions.length}`]].map(([label, value]) => <Card key={String(label)} className="p-5"><div className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</div><div className="mt-2 text-xl font-bold text-slate-950">{value}</div></Card>)}</div>
    <div className="grid gap-6 xl:grid-cols-[.8fr_1.2fr]">
      <Card className="p-6"><h2 className="font-bold">Recommended response</h2><div className="mt-5 space-y-4">{incident.recommended_actions.map((item) => <div key={item} className="flex gap-3 text-sm leading-6 text-slate-600"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0f9f8f]" />{item}</div>)}</div><div className="mt-6 rounded-xl border border-amber-100 bg-amber-50 p-4 text-xs leading-5 text-amber-800">All outbound actions are demonstration workflows. No platform request, sponsor message, or insurer submission is sent.</div></Card>
      <Card className="p-6"><h2 className="font-bold">Mitigation actions</h2><p className="mt-1 text-sm text-slate-500">Complete the evidence and escalation path before claim review.</p><div className="mt-5 grid gap-3 md:grid-cols-2">{actions.map(([name, label, Icon]) => { const complete = incident.completed_actions.includes(name); return <SecondaryButton key={name} onClick={() => perform(name)} disabled={complete || working === name} className="justify-start"><Icon className="h-4 w-4" />{complete ? `Completed: ${label}` : working === name ? "Working..." : label}</SecondaryButton>; })}</div><div className="mt-7 flex justify-end"><Link href={`/claims/${id}`} className="rounded-xl bg-[#5d52e8] px-4 py-3 text-sm font-bold text-white">Continue to claim assessment</Link></div></Card>
    </div>
  </div>;
}
