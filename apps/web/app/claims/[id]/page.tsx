"use client";

import { Calculator, CheckCircle2, FileText, HandCoins, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorNotice,
  LoadingBlock,
  MetricCard,
  PageContainer,
  PageHeading,
  SectionHeading,
  StatusBadge,
} from "@/components/ui";
import { api } from "@/lib/api";
import { claimStatusLabel, currency, humanize } from "@/lib/presentation";
import type { ClaimAssessment, ClaimLosses, Incident } from "@/lib/types";

const initialLosses: ClaimLosses = {
  lost_sponsorship: 9000,
  demonetisation: 2500,
  legal_costs: 2000,
  takedown_costs: 500,
  investigation_costs: 750,
  crisis_communication: 250,
};

const lossMeta: Record<keyof ClaimLosses, { label: string; description: string }> = {
  lost_sponsorship: {
    label: "Lost sponsorship revenue",
    description: "Cancelled or delayed brand income tied to the incident.",
  },
  demonetisation: {
    label: "Demonetisation",
    description: "Platform revenue loss or temporary monetisation restriction.",
  },
  legal_costs: {
    label: "Legal costs",
    description: "Counsel, evidence preparation, and platform dispute support.",
  },
  takedown_costs: {
    label: "Takedown costs",
    description: "Removal-service and brand-protection expenses.",
  },
  investigation_costs: {
    label: "Investigation costs",
    description: "Incident analysis and digital-forensic support.",
  },
  crisis_communication: {
    label: "Crisis communication",
    description: "Creator-approved clarification and reputation recovery support.",
  },
};

export default function ClaimPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [losses, setLosses] = useState(initialLosses);
  const [assessment, setAssessment] = useState<ClaimAssessment | null>(null);
  const [incident, setIncident] = useState<Incident | null>(null);
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const total = useMemo(() => Object.values(losses).reduce((sum, value) => sum + value, 0), [losses]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    Promise.allSettled([api.findings(), api.claimState(id)]).then(async ([findingsResult, claimStateResult]) => {
      if (!active) return;
      if (claimStateResult.status === "fulfilled") {
        setAssessment(claimStateResult.value.assessment);
      }
      if (findingsResult.status === "fulfilled") {
        const analysedFinding = findingsResult.value.find((finding) => finding.id === id && finding.status === "ANALYSED");
        if (analysedFinding) {
          try {
            const data = await api.incident(id);
            if (active) setIncident(data);
          } catch {
            if (active) setIncident(null);
          }
        } else {
          setIncident(null);
        }
      }
      if (active) setLoading(false);
    }).catch(() => {
      if (!active) return;
      setIncident(null);
      setAssessment(null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [id]);

  async function assess() {
    setWorking(true);
    setError("");
    setNotice("");
    try {
      setAssessment(await api.assessClaim(id, losses));
      setNotice("Claim evidence compiled and saved to the in-memory demo state.");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Assessment failed");
    } finally {
      setWorking(false);
    }
  }

  return (
    <PageContainer>
      <PageHeading
        breadcrumb="Dashboard / Incident response / Insurance assessment"
        eyebrow="Cyber liability insurance"
        title="Financial-loss assessment"
        description="Compile covered loss categories and evidence for insurer review. CreatorTrust Shield never displays a claim as automatically approved or paid."
      />

      {error && <ErrorNotice message={`${error}. Analyse the incident before assessing losses.`} />}
      {notice && <Card className="border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">{notice}</Card>}

      {loading && <LoadingBlock label="Loading incident and claim state..." />}

      {!loading && !incident && (
        <EmptyState
          icon={<FileText className="h-8 w-8" />}
          title="Analyse an incident before claim assessment"
          description="This page needs an analysed incident from the registry comparison and simulated AI model before it can compile financial-loss evidence."
          action={
            <Link href={`/analysis/${id}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
              Open threat analysis
            </Link>
          }
        />
      )}

      {!loading && incident && <div className="metric-grid">
        <MetricCard icon={<FileText className="h-5 w-5" />} label="Incident evidence" value={incident ? humanize(incident.analysis.classification) : "Pending"} detail="Analysis must exist before eligibility assessment" tone={incident ? "indigo" : "amber"} />
        <MetricCard icon={<ShieldCheck className="h-5 w-5" />} label="Covered event" value="AI impersonation" detail="Triggered only by verified likely deepfake evidence" tone="cyan" />
        <MetricCard icon={<HandCoins className="h-5 w-5" />} label="Claimed loss" value={currency(total)} detail="Editable demonstration loss values" tone="amber" />
        <MetricCard icon={<CheckCircle2 className="h-5 w-5" />} label="Maximum positive status" value="Review" detail="ELIGIBLE_FOR_REVIEW, not approval" tone="emerald" />
      </div>}

      {!loading && incident && <div className="grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
        <Card className="p-6">
          <SectionHeading
            title="Documented financial losses"
            description="Loss categories mirror the prototype insurance scope and remain editable for the demo."
            actions={<Calculator className="h-5 w-5 text-indigo-600" />}
          />
          <div className="grid gap-4 md:grid-cols-2">
            {(Object.keys(losses) as (keyof ClaimLosses)[]).map((key) => (
              <label key={key} className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-800">
                <span>{lossMeta[key].label}</span>
                <span className="mt-1 block text-xs font-normal leading-5 text-slate-500">{lossMeta[key].description}</span>
                <div className="mt-3 flex items-center rounded-lg border border-slate-200 bg-white px-3 focus-within:border-indigo-500">
                  <span className="text-slate-400">A$</span>
                  <input
                    type="number"
                    min="0"
                    value={losses[key]}
                    onChange={(event) => setLosses((current) => ({ ...current, [key]: Number(event.target.value) || 0 }))}
                    className="w-full bg-transparent px-2 py-3 outline-none"
                    aria-label={lossMeta[key].label}
                  />
                </div>
              </label>
            ))}
          </div>
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Total claimed loss</div>
              <div className="mt-1 text-3xl font-bold text-slate-950">{currency(total)}</div>
            </div>
            <Button onClick={assess} disabled={working}>
              <ShieldCheck className="h-4 w-4" />
              {working ? "Assessing..." : "Assess eligibility"}
            </Button>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <SectionHeading title="Evidence summary" description="The claim package references the analysed incident, source validation, AI evidence, and mitigation state." />
            {incident ? (
              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3"><span className="text-slate-500">Classification</span><span className="font-bold text-slate-950">{humanize(incident.analysis.classification)}</span></div>
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3"><span className="text-slate-500">Risk level</span><span className="font-bold text-slate-950">{incident.analysis.risk}</span></div>
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3"><span className="text-slate-500">Deepfake probability</span><span className="font-bold text-slate-950">{incident.analysis.deepfake_probability}%</span></div>
                <div className="flex justify-between gap-4 border-b border-slate-100 pb-3"><span className="text-slate-500">Mitigation actions</span><span className="font-bold text-slate-950">{incident.completed_actions.length} completed</span></div>
                <div className="flex justify-between gap-4"><span className="text-slate-500">Estimated impact</span><span className="font-bold text-slate-950">{currency(incident.estimated_financial_impact)}</span></div>
              </div>
            ) : (
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                No analysed incident is loaded yet. Return to threat analysis before running the assessment.
              </div>
            )}
          </Card>

          <Card className="overflow-hidden">
            {assessment ? (
              <>
                <div className="bg-[#081424] p-6 text-white">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Assessment outcome</div>
                  <h2 className="mt-3 text-2xl font-bold">{claimStatusLabel(assessment.claim_status)}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{assessment.explanation}</p>
                </div>
                <div className="space-y-4 p-6">
                  {[
                    ["Incident verified", assessment.incident_verified ? "Yes" : "No"],
                    ["Covered event", assessment.covered_event],
                    ["Claimed loss", currency(assessment.claimed_loss)],
                    ["Estimated eligible amount", currency(assessment.eligible_amount)],
                  ].map(([label, value]) => (
                    <div key={String(label)} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                      <span className="text-sm text-slate-500">{label}</span>
                      <span className="text-right text-sm font-bold text-slate-900">{value}</span>
                    </div>
                  ))}
                  <Badge className="border-amber-200 bg-amber-50 text-amber-800">Human insurer review required</Badge>
                </div>
              </>
            ) : (
              <div className="grid min-h-80 place-items-center p-8 text-center">
                <div>
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg bg-indigo-50 text-indigo-600">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-slate-950">Ready for insurer-review assessment</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    Enter or review loss values, then compile the incident for eligibility review.
                  </p>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>}

      {!loading && incident && <Card className="border-cyan-200 bg-cyan-50/80 p-5">
        <p className="text-sm leading-6 text-cyan-900">
          This page estimates whether an evidence-backed incident is eligible for insurer review. It does not approve, deny, pay, or underwrite a real insurance claim.
          <Link href={`/incidents/${id}`} className="ml-2 font-bold text-cyan-950 underline">Return to incident response</Link>
        </p>
      </Card>}
    </PageContainer>
  );
}
