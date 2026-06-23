"use client";

import { RotateCcw, ShieldCheck } from "lucide-react";

import { useDemo } from "@/lib/demo-store";
import { STAGE_ORDER, type Stage } from "@/lib/demo-data";
import { GhostButton, PrototypeBadge, Workflow, type FlowState } from "@/components/observatory";
import {
  CompleteStage,
  FingerprintStage,
  MonitorStage,
  OverviewStage,
  RegisterStage,
  ReportStage,
  ReviewStage,
} from "@/components/stages";

const STAGE_LABELS: Record<Stage, string> = {
  overview: "Overview",
  register: "Register",
  fingerprint: "Fingerprint",
  monitor: "Monitor",
  review: "Review",
  report: "Report",
  complete: "Complete",
};

export default function Home() {
  const demo = useDemo();
  const { stage, completed, incidentStatus, reset } = demo;

  const flowSteps = STAGE_ORDER.map((key) => {
    let state: FlowState;
    if (completed.includes(key)) {
      state = key === "report" ? "reported" : "completed";
    } else if (stage === key) {
      state = key === "review" ? "threat" : "active";
    } else {
      state = "pending";
    }
    return { key, label: STAGE_LABELS[key], state };
  });

  function renderStage() {
    switch (stage) {
      case "overview":
        return <OverviewStage />;
      case "register":
        return <RegisterStage />;
      case "fingerprint":
        return <FingerprintStage />;
      case "monitor":
        return <MonitorStage />;
      case "review":
        return <ReviewStage />;
      case "report":
        return <ReportStage />;
      case "complete":
        return <CompleteStage />;
    }
  }

  const showFlow = stage !== "overview";

  return (
    <div className="min-h-screen">
      <header className="z-30 border-b border-[var(--line)] bg-[rgba(7,11,24,0.7)] backdrop-blur-xl lg:sticky lg:top-0">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
          <button
            type="button"
            onClick={() => demo.setStage("overview")}
            className="flex items-center gap-2.5"
            aria-label="CreatorTrust Shield home"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[var(--monitoring)] to-[var(--fingerprint)] text-[#04121a]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="text-left">
              <span className="block text-sm font-bold text-[var(--text)]">CreatorTrust Shield</span>
              <span className="block text-[0.65rem] font-medium text-[var(--text-muted)]">
                Internet identity protection
              </span>
            </span>
          </button>
          <div className="flex items-center gap-2">
            <PrototypeBadge />
            <GhostButton
              onClick={reset}
              aria-label="Reset demo"
              className="min-h-9 px-3 py-1.5 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </GhostButton>
          </div>
        </div>
        {showFlow && (
          <div className="mx-auto max-w-5xl px-4 pb-4 md:px-6">
            <Workflow steps={flowSteps} />
          </div>
        )}
      </header>

      <main className="px-4 py-10 md:px-6">{renderStage()}</main>

      <footer className="border-t border-[var(--line)] px-4 py-6 text-center text-xs text-[var(--text-muted)]">
        CreatorTrust Shield · Prototype demonstration · Monitoring, fingerprints, and AI results are
        simulated and deterministic. {incidentStatus === "submitted" && "Incident prepared locally."}
      </footer>
    </div>
  );
}
