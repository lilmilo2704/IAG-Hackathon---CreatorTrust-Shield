"use client";

import { ArrowRight, BrainCircuit, DatabaseZap, Fingerprint, Mic2, ScanFace, ShieldAlert, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import {
  Button,
  Card,
  ClassificationBadge,
  EmptyState,
  ErrorNotice,
  EvidenceRow,
  PageContainer,
  PageHeading,
  RiskBadge,
  SectionHeading,
  StatusBadge,
} from "@/components/ui";
import { api } from "@/lib/api";
import type { Incident } from "@/lib/types";

const progress = [
  "Extracting prepared media signals...",
  "Checking source account against the trusted registry...",
  "Comparing simulated content and identity fingerprints...",
  "Analysing facial, voice, and lip-sync inconsistencies...",
  "Validating sponsorship records...",
  "Calculating authenticity and risk classification...",
];

function ScoreBar({ label, value, tone = "indigo" }: { label: string; value: number; tone?: "indigo" | "red" | "emerald" | "amber" }) {
  const colors = {
    indigo: "bg-indigo-600",
    red: "bg-red-500",
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
  };
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-slate-700">{label}</span>
        <span className="font-bold text-slate-950">{value}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${colors[tone]}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export default function AnalysisPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [incident, setIncident] = useState<Incident | null>(null);
  const [analysing, setAnalysing] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    api.findings()
      .then((findings) => findings.find((finding) => finding.id === id && finding.status === "ANALYSED"))
      .then((analysedFinding) => {
        if (!active || !analysedFinding) return undefined;
        return api.incident(id).then((data) => {
          if (active) setIncident(data);
        });
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [id]);

  async function analyse() {
    if (analysing) return;
    setAnalysing(true);
    setError("");
    setNotice("");
    setStep(0);
    const timer = window.setInterval(() => setStep((current) => Math.min(current + 1, progress.length - 1)), 420);
    try {
      let result: Incident;
      try {
        result = await api.analyse(id);
      } catch (reason) {
        const message = reason instanceof Error ? reason.message : "";
        if (!message.toLowerCase().includes("monitoring scan")) {
          throw reason;
        }
        setNotice("Monitoring scan state was missing, so the prototype loaded the deterministic prepared findings and retried analysis.");
        await api.scan();
        result = await api.analyse(id);
      }
      await new Promise((resolve) => setTimeout(resolve, 2200));
      setIncident(result);
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : "Analysis failed";
      setError(
        message.includes("Finding not found")
          ? "This route does not match one of the four seeded demo findings."
          : message,
      );
    } finally {
      clearInterval(timer);
      setAnalysing(false);
    }
  }

  return (
    <PageContainer>
      <PageHeading
        breadcrumb="Dashboard / Monitoring / Threat analysis"
        eyebrow="Threat analysis"
        title="Registry comparison + simulated AI model"
        description="CreatorTrust combines trusted-registry evidence with conceptual deepfake-model evidence. High face or voice match means the media appears to represent Maya; it is not proof of authenticity."
        actions={
          !incident ? (
            <Button onClick={analyse} disabled={analysing} aria-busy={analysing}>
              <BrainCircuit className="h-4 w-4" />
              {analysing ? "Analysing..." : "Run CreatorTrust analysis"}
            </Button>
          ) : (
            <Link href={`/incidents/${incident.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">
              Open incident response <ArrowRight className="h-4 w-4" />
            </Link>
          )
        }
      />

      {notice && <Card className="border-cyan-200 bg-cyan-50 p-4 text-sm font-semibold text-cyan-900">{notice}</Card>}
      {error && (
        <>
          <ErrorNotice message={`${error} Return to monitoring to choose one of the prepared findings.`} />
          <Link href="/monitoring" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
            Back to monitoring
          </Link>
        </>
      )}

      {analysing && (
        <Card className="p-7">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-indigo-50 text-indigo-600">
              <BrainCircuit className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <div className="font-bold text-slate-950">CreatorTrust analysis in progress</div>
              <div className="mt-1 text-sm text-slate-500">{progress[step]}</div>
            </div>
          </div>
          <div className="mt-5 h-2 rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: `${((step + 1) / progress.length) * 100}%` }} />
          </div>
        </Card>
      )}

      {!analysing && !incident && !error && (
        <EmptyState
          icon={<ShieldAlert className="h-8 w-8" />}
          title="Ready for deterministic analysis"
          description="The backend selects the prepared scenario by finding ID and returns consistent registry evidence, simulated AI scores, classification, and risk. If scan state is missing, the page will load the prepared monitoring records first."
        />
      )}

      {incident && (
        <>
          <Card className="overflow-hidden">
            <div className="bg-[#081424] p-6 text-white md:p-8">
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Final classification</div>
                  <h2 className="mt-2 text-3xl font-bold">{incident.finding.content_title}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">{incident.analysis.rationale}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <ClassificationBadge classification={incident.analysis.classification} />
                  <RiskBadge risk={incident.analysis.risk} />
                </div>
              </div>
            </div>
            <div className="grid gap-3 p-5 md:grid-cols-2 xl:grid-cols-4">
              {[
                [<BrainCircuit key="icon" className="h-5 w-5" />, "Deepfake probability", `${incident.analysis.deepfake_probability}%`, "Conceptual AI model output"],
                [<ShieldCheck key="icon" className="h-5 w-5" />, "Authenticity score", `${incident.analysis.authenticity_score}%`, "Combined source, fingerprint, and AI evidence"],
                [<ScanFace key="icon" className="h-5 w-5" />, "Face match", `${incident.analysis.face_match}%`, "Representation signal, not authenticity proof"],
                [<Mic2 key="icon" className="h-5 w-5" />, "Voice match", `${incident.analysis.voice_match}%`, "Representation signal, not authenticity proof"],
              ].map(([icon, label, value, detail]) => (
                <div key={String(label)} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-white text-indigo-600">{icon}</div>
                    <div className="text-2xl font-bold text-slate-950">{value}</div>
                  </div>
                  <div className="text-sm font-semibold text-slate-800">{label}</div>
                  <div className="mt-1 text-xs leading-5 text-slate-500">{detail}</div>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid gap-6 xl:grid-cols-[.9fr_1.1fr]">
            <Card className="p-6">
              <SectionHeading
                title="Registry and authorization evidence"
                description="Official source, fingerprint match, creator representation, and sponsor validation."
                actions={<DatabaseZap className="h-5 w-5 text-indigo-600" />}
              />
              <div className="space-y-3">
                {incident.analysis.registry_evidence.map((item) => <EvidenceRow key={item.label} item={item} />)}
              </div>
            </Card>

            <Card className="p-6">
              <SectionHeading
                title="Simulated AI model evidence"
                description="Conceptual deepfake-detection scores generated deterministically for the demo scenario."
                actions={<StatusBadge tone="cyan">Simulated model output</StatusBadge>}
              />
              <div className="mb-6 space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <ScoreBar label="Deepfake probability" value={incident.analysis.deepfake_probability} tone={incident.analysis.deepfake_probability > 70 ? "red" : "emerald"} />
                <ScoreBar label="Facial manipulation" value={incident.analysis.facial_manipulation_score} tone={incident.analysis.facial_manipulation_score > 70 ? "red" : "indigo"} />
                <ScoreBar label="Voice cloning" value={incident.analysis.voice_clone_score} tone={incident.analysis.voice_clone_score > 70 ? "red" : "indigo"} />
                <ScoreBar label="Lip-sync anomaly" value={incident.analysis.lip_sync_anomaly_score} tone={incident.analysis.lip_sync_anomaly_score > 70 ? "red" : "amber"} />
              </div>
              <div className="space-y-3">
                {incident.analysis.ai_evidence.map((item) => <EvidenceRow key={item.label} item={item} />)}
              </div>
            </Card>
          </div>

          <Card className="border-cyan-200 bg-cyan-50/80 p-5">
            <div className="flex gap-3">
              <Fingerprint className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700" />
              <p className="text-sm leading-6 text-cyan-900">
                Analysis is deterministic and prototype-only. Registry evidence establishes source and authorization. Simulated AI evidence estimates manipulation risk. Face and voice matches indicate the content appears to represent the protected creator.
              </p>
            </div>
          </Card>
        </>
      )}
    </PageContainer>
  );
}
