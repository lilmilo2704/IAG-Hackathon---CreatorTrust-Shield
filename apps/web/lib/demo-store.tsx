"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  DEMO_FORM,
  EMPTY_FORM,
  FIXED_FINGERPRINTS,
  FINDINGS,
  type Finding,
  type FingerprintResult,
  type RegistrationForm,
  type Stage,
} from "@/lib/demo-data";

export type MonitoringStatus = "idle" | "scanning" | "complete";
export type IncidentStatus = "none" | "submitted";

interface DemoState {
  stage: Stage;
  completed: Stage[];
  form: RegistrationForm;
  fingerprint: FingerprintResult | null;
  monitoringStatus: MonitoringStatus;
  findings: Finding[];
  selectedFindingId: string | null;
  incidentStatus: IncidentStatus;
  demoComplete: boolean;
}

interface DemoApi extends DemoState {
  setStage: (s: Stage) => void;
  completeStage: (s: Stage, next: Stage) => void;
  setForm: (updater: Partial<RegistrationForm>) => void;
  fillDemoData: () => void;
  generateFingerprint: () => Promise<FingerprintResult>;
  startMonitoring: () => void;
  finishMonitoring: () => void;
  selectFinding: (id: string) => void;
  submitIncident: () => void;
  reset: () => void;
}

const INITIAL: DemoState = {
  stage: "overview",
  completed: [],
  form: EMPTY_FORM,
  fingerprint: null,
  monitoringStatus: "idle",
  findings: [],
  selectedFindingId: null,
  incidentStatus: "none",
  demoComplete: false,
};

const DemoContext = createContext<DemoApi | null>(null);

async function computeSha256(seed: string): Promise<string> {
  try {
    if (typeof crypto !== "undefined" && crypto.subtle) {
      const bytes = new TextEncoder().encode(seed);
      const digest = await crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
  } catch {
    /* fall through to deterministic fallback */
  }
  return FIXED_FINGERPRINTS.fallbackSha256;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DemoState>(INITIAL);

  const setStage = useCallback((stage: Stage) => {
    setState((s) => ({ ...s, stage }));
  }, []);

  const completeStage = useCallback((stage: Stage, next: Stage) => {
    setState((s) => ({
      ...s,
      completed: s.completed.includes(stage) ? s.completed : [...s.completed, stage],
      stage: next,
    }));
  }, []);

  const setForm = useCallback((updater: Partial<RegistrationForm>) => {
    setState((s) => ({ ...s, form: { ...s.form, ...updater } }));
  }, []);

  const fillDemoData = useCallback(() => {
    setState((s) => ({ ...s, form: { ...DEMO_FORM } }));
  }, []);

  const generateFingerprint = useCallback(async (): Promise<FingerprintResult> => {
    let current: RegistrationForm = EMPTY_FORM;
    setState((s) => {
      current = s.form;
      return s;
    });
    const seed = [
      current.displayName || DEMO_FORM.displayName,
      current.contentTitle || DEMO_FORM.contentTitle,
      current.contentType,
      current.originalPlatform,
      current.officialUsername || DEMO_FORM.officialUsername,
      current.fileName || DEMO_FORM.fileName,
    ].join("|");

    const sha256 = await computeSha256(seed);
    const fp: FingerprintResult = {
      sha256,
      videoFingerprint: FIXED_FINGERPRINTS.videoFingerprint,
      audioFingerprint: FIXED_FINGERPRINTS.audioFingerprint,
      faceReference: FIXED_FINGERPRINTS.faceReference,
      voiceReference: FIXED_FINGERPRINTS.voiceReference,
      registrationId: FIXED_FINGERPRINTS.registrationId,
      timestamp: "2026-06-23 09:01 UTC",
      ownershipStatus: FIXED_FINGERPRINTS.ownershipStatus,
      fileName: current.fileName || DEMO_FORM.fileName,
      fileType: FIXED_FINGERPRINTS.fileType,
      fileSize: FIXED_FINGERPRINTS.fileSize,
      durationLabel: FIXED_FINGERPRINTS.durationLabel,
    };
    setState((s) => ({ ...s, fingerprint: fp }));
    return fp;
  }, []);

  const startMonitoring = useCallback(() => {
    setState((s) => ({ ...s, monitoringStatus: "scanning", findings: [] }));
  }, []);

  const finishMonitoring = useCallback(() => {
    setState((s) => ({ ...s, monitoringStatus: "complete", findings: FINDINGS }));
  }, []);

  const selectFinding = useCallback((id: string) => {
    setState((s) => ({ ...s, selectedFindingId: id }));
  }, []);

  const submitIncident = useCallback(() => {
    setState((s) => ({
      ...s,
      incidentStatus: "submitted",
      demoComplete: true,
      completed: s.completed.includes("report") ? s.completed : [...s.completed, "report"],
      stage: "complete",
    }));
  }, []);

  const reset = useCallback(() => {
    setState({ ...INITIAL });
  }, []);

  const value = useMemo<DemoApi>(
    () => ({
      ...state,
      setStage,
      completeStage,
      setForm,
      fillDemoData,
      generateFingerprint,
      startMonitoring,
      finishMonitoring,
      selectFinding,
      submitIncident,
      reset,
    }),
    [
      state,
      setStage,
      completeStage,
      setForm,
      fillDemoData,
      generateFingerprint,
      startMonitoring,
      finishMonitoring,
      selectFinding,
      submitIncident,
      reset,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoApi {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
