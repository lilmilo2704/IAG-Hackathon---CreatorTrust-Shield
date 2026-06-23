"use client";

import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  CheckCircle2,
  FileDown,
  Gavel,
  Megaphone,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import {
  Card,
  ClassificationBadge,
  ErrorNotice,
  EvidenceRow,
  LoadingBlock,
  MetricCard,
  PageContainer,
  PageHeading,
  RiskBadge,
  SecondaryButton,
  SectionHeading,
  StatusBadge,
  Timeline,
} from "@/components/ui";
import { api } from "@/lib/api";
import { humanize } from "@/lib/presentation";
import type { Incident } from "@/lib/types";

const actions = [
  ["evidence-package", "Generate evidence package", "Compile registry, AI, and identity evidence.", FileDown],
  ["takedown-request", "Prepare takedown request", "Create a platform-ready dispute packet for the suspicious content.", Gavel],
  ["notify-sponsor", "Prepare sponsor notification", "Generate a sponsor-facing notice for brand misuse.", Megaphone],
  ["incident-response", "Start incident response", "Open the mitigation workflow for creator communications and tracking.", BellRing],
  ["publish-advisory", "Prepare creator advisory", "Draft a public clarification for audiences and official channels.", ShieldAlert],
] as const;

export default function IncidentPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [incident, setIncident] = useState<Incident | null>(null);
  const [error, setError] = useState("");
  const [working, setWorking] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    api.incident(id).then(setIncident).catch((reason: Error) => setError(reason.message));
  }, [id]);

  async function perform(actionName: string) {
    setWorking(actionName);
    setError("");
    setFeedback("");
    try {
      const response = await api.action(id, actionName);
      setFeedback(response.message);
      setIncident(await api.incident(id));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Action failed");
    } finally {
      setWorking("");
    }
  }

  const timelineItems = useMemo(() => {
    if (!incident) return [];
    return [
      {
        title: "Suspicious content discovered",
        description: `${incident.finding.platform} finding detected from ${incident.finding.account_name}.`,
        meta: new Date(incident.finding.detected_at).toLocaleString("en-AU"),
        complete: true,
      },
      {
        title: "Registry comparison completed",
        description: "Source, fingerprint, face, voice, and sponsor evidence compiled.",
        meta: incident.analysis.official_source ? "Official source" : "Unofficial source",
        complete: true,
      },
      {
        title: "Simulated AI analysis completed",
        description: `${incident.analysis.deepfake_probability}% deepfake probability with classification ${humanize(incident.analysis.classification)}.`,
        meta: `${incident.analysis.risk} risk`,
        complete: true,
      },
      {
        title: "Mitigation workflow",
        description: `${incident.completed_actions.length} of ${actions.length} demonstration actions completed.`,
        meta: humanize(incident.status),
        complete: incident.completed_actions.length > 0,
      },
      {
        title: "Creator advisory",
        description: "Prepare an official clarification for audiences and affected partners.",
        meta: incident.completed_actions.includes("publish-advisory") ? "Prepared" : "Pending",
        complete: incident.completed_actions.includes("publish-advisory"),
      },
    ];
  }, [incident]);

  if (error && !incident) {
    return (
      <PageContainer>
        <ErrorNotice message={`${error}. Incident response is available after a finding has been analysed.`} />
        <div className="flex flex-wrap gap-3">
          <Link href="/monitoring" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50">
            Return to monitoring
          </Link>
          <Link href={`/analysis/${id}`} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-bold text-white">
            Open threat analysis <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PageContainer>
    );
  }

  if (!incident) {
    return (
      <PageContainer>
        <LoadingBlock label="Loading incident evidence..." />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeading
        breadcrumb="Dashboard / Threat analysis / Incident response"
        eyebrow="Incident response"
        title={incident.finding.content_title}
        description="Evidence-backed response workflow for suspicious creator identity abuse. External takedown, sponsor, and public-advisory actions are simulated and visibly tracked."
        actions={
          <>
            <ClassificationBadge classification={incident.analysis.classification} />
            <RiskBadge risk={incident.analysis.risk} />
          </>
        }
      />

      {error && <ErrorNotice message={error} />}
      {feedback && <Card className="border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">{feedback}</Card>}

      <div className="metric-grid">
        <MetricCard icon={<ShieldAlert className="h-5 w-5" />} label="Incident status" value={humanize(incident.status)} detail="Updated by demonstration response actions" tone={incident.status === "CREATOR_REVIEW_READY" ? "emerald" : "amber"} />
        <MetricCard icon={<AlertTriangle className="h-5 w-5" />} label="Potential reach" value={incident.estimated_reach.toLocaleString()} detail="Estimated audience exposure" tone="red" />
        <MetricCard icon={<ShieldAlert className="h-5 w-5" />} label="Identity signals" value={`${incident.analysis.face_match}% / ${incident.analysis.voice_match}%`} detail="Face and voice representation signals" tone="cyan" />
        <MetricCard icon={<CheckCircle2 className="h-5 w-5" />} label="Response actions" value={`${incident.completed_actions.length} / ${actions.length}`} detail="Simulated workflow completion" tone="indigo" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[.95fr_1.05fr]">
        <Card className="p-6">
          <SectionHeading
            title="Incident summary"
            description="The incident combines suspicious-content details, registry evidence, AI evidence, severity, and identity-abuse context."
          />
          <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm">
            <div className="flex justify-between gap-4"><span className="text-slate-500">Platform</span><span className="font-semibold text-slate-950">{incident.finding.platform}</span></div>
            <div className="flex justify-between gap-4"><span className="text-slate-500">Source account</span><span className="font-semibold text-slate-950">{incident.finding.account_name}</span></div>
            <div className="flex justify-between gap-4"><span className="text-slate-500">Content type</span><span className="text-right font-semibold text-slate-950">{incident.finding.content_type}</span></div>
            <div className="flex justify-between gap-4"><span className="text-slate-500">Deepfake probability</span><span className="font-semibold text-slate-950">{incident.analysis.deepfake_probability}%</span></div>
            <div className="flex justify-between gap-4"><span className="text-slate-500">Sponsor validation</span><span className="font-semibold text-slate-950">{incident.analysis.sponsorship_valid ? "Registered sponsor" : "Unregistered sponsor"}</span></div>
          </div>
          <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-900">
            Takedown, sponsor notification, evidence package, and creator advisory are workflow demonstrations only. No external request is sent.
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeading title="Incident timeline" description="A clear chain from detection to analysis, mitigation, and creator communication." />
          <Timeline items={timelineItems} />
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card className="p-6">
          <SectionHeading title="Evidence package preview" description="Key evidence carried forward into mitigation and platform dispute support." />
          <div className="space-y-3">
            {[...incident.analysis.registry_evidence.slice(0, 3), ...incident.analysis.ai_evidence.slice(0, 2)].map((item) => (
              <EvidenceRow key={item.label} item={item} />
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeading
            title="Recommended actions"
            description="These recommendations support takedown, sponsor communication, creator response, and audience clarification."
            actions={<StatusBadge tone="cyan">Human-led workflow</StatusBadge>}
          />
          <div className="space-y-4">
            {incident.recommended_actions.map((item) => (
              <div key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-700" />
                {item}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <SectionHeading
          title="Mitigation support"
          description="Buttons visibly update this prototype workflow and do not perform external platform, sponsor, or public delivery."
        />
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {actions.map(([name, label, description, Icon]) => {
            const complete = incident.completed_actions.includes(name);
            return (
              <SecondaryButton
                key={name}
                onClick={() => perform(name)}
                disabled={complete || working === name}
                className={`h-full flex-col items-start justify-start text-left ${complete ? "border-emerald-200 bg-emerald-50 text-emerald-800" : ""}`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  {complete ? "Completed" : working === name ? "Working..." : label}
                </span>
                <span className="text-xs font-normal leading-5 text-slate-500">{complete ? label : description}</span>
              </SecondaryButton>
            );
          })}
        </div>
        <div className="mt-6 flex justify-end">
          <Link href="/monitoring" className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-bold text-white hover:bg-indigo-700">
            Return to monitoring queue <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Card>
    </PageContainer>
  );
}
