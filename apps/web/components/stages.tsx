"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  Download,
  Fingerprint,
  FileText,
  Play,
  Radar,
  Send,
  ShieldCheck,
  Sparkles,
  Upload,
} from "lucide-react";

import { useDemo } from "@/lib/demo-store";
import {
  CRITICAL_FINDING_ID,
  DEEPFAKE_CONCLUSION,
  DEEPFAKE_REASONS,
  EVIDENCE_ITEMS,
  FINGERPRINT_STEPS,
  FINDINGS,
  GLOSSARY,
  INCIDENT_RESULT,
  MONITOR_STEPS,
  PLATFORMS,
  REQUESTED_ACTIONS,
  classificationLabel,
} from "@/lib/demo-data";
import {
  CriticalButton,
  FieldRow,
  Glitch,
  GhostButton,
  InfoTip,
  PrimaryButton,
  Reveal,
  Spotlight,
  ThreatCard,
} from "@/components/observatory";
import { MonitoringRadar } from "@/components/radar";
import { ProcessLog } from "@/components/process-log";

function StageShell({
  eyebrow,
  title,
  description,
  children,
  accent = "cyan",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  accent?: "cyan" | "purple" | "green" | "red" | "blue";
}) {
  const accentColor: Record<string, string> = {
    cyan: "text-[var(--monitoring)]",
    purple: "text-[var(--fingerprint)]",
    green: "text-[var(--authentic)]",
    red: "text-[var(--critical)]",
    blue: "text-[var(--incident)]",
  };
  return (
    <section className="mx-auto w-full max-w-5xl space-y-6">
      <div>
        <div className={`text-xs font-bold uppercase tracking-[0.2em] ${accentColor[accent]}`}>
          {eyebrow}
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text)] md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-soft)]">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

// ===================================================================
// OVERVIEW — scroll storytelling
// ===================================================================
export function OverviewStage() {
  const { setStage } = useDemo();
  const story = [
    { n: "01", t: "Upload original content", d: "A creator registers her authentic media as the trusted source of truth." },
    { n: "02", t: "Create trusted fingerprints", d: "We generate a real SHA-256 and simulated visual, audio, face, and voice references." },
    { n: "03", t: "Monitor public platforms", d: "A simulated observatory scans YouTube, TikTok, Instagram, X, and more." },
    { n: "04", t: "Detect unauthorised use", d: "Reuploads, lookalike accounts, and deepfake sponsorships surface as findings." },
    { n: "05", t: "Review the evidence", d: "Face, voice, fingerprint, and sponsor signals explain why content was flagged." },
    { n: "06", t: "Report the incident", d: "Package the evidence and prepare a platform report and takedown request." },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl space-y-20">
      {/* Hero */}
      <Reveal className="pt-6 text-center">
        <span className="chip chip-cyan mx-auto">
          <Sparkles className="h-3.5 w-3.5" /> Editorial Cyber Observatory
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-[var(--text)] md:text-6xl">
          Protect a creator&apos;s identity from{" "}
          <Glitch text="deepfakes" trigger="hero" className="text-[var(--critical)]" />
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--text-soft)]">
          CreatorTrust Shield registers original content, fingerprints it, monitors public
          platforms, and surfaces unauthorised reuse and fake sponsorships — then turns the
          evidence into a ready-to-file incident.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PrimaryButton onClick={() => setStage("register")}>
            <Play className="h-4 w-4" /> Start Demo
          </PrimaryButton>
          <span className="text-xs text-[var(--text-muted)]">~2 minutes · fully simulated</span>
        </div>
      </Reveal>

      {/* Product visual: radar + fingerprint preview */}
      <Reveal className="grid gap-6 md:grid-cols-2">
        <Spotlight className="glass glass-lit rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--monitoring)]">
            <Radar className="h-4 w-4" /> Live monitoring observatory
          </div>
          <MonitoringRadar scanning activatedCount={PLATFORMS.length} threat />
        </Spotlight>
        <Spotlight className="glass glass-lit rounded-2xl p-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[var(--fingerprint)]">
            <Fingerprint className="h-4 w-4" /> Trusted fingerprint record
          </div>
          <div className="space-y-1">
            <FieldRow label="SHA-256" value="9f2c4a7b…c7f201e" mono />
            <FieldRow label="Video fingerprint" value="VF-92AC-71F8-B204" mono />
            <FieldRow label="Audio fingerprint" value="AF-441D-09E7-C382" mono />
            <FieldRow label="Face reference" value="FACE-LB-0098" mono />
            <FieldRow label="Voice reference" value="VOICE-LB-0142" mono />
            <FieldRow label="Ownership" value="Confirmed" />
          </div>
        </Spotlight>
      </Reveal>

      {/* Story sections */}
      <div className="space-y-5">
        {story.map((s, i) => (
          <Reveal key={s.n} delay={i * 40}>
            <Spotlight className="glass flex items-start gap-5 rounded-2xl p-6">
              <div className="font-mono text-2xl font-bold text-[var(--monitoring)]">{s.n}</div>
              <div>
                <h3 className="text-lg font-bold text-[var(--text)]">{s.t}</h3>
                <p className="mt-1 text-sm leading-6 text-[var(--text-soft)]">{s.d}</p>
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>

      <Reveal className="pb-10 text-center">
        <PrimaryButton onClick={() => setStage("register")}>
          <Play className="h-4 w-4" /> Start Demo
        </PrimaryButton>
      </Reveal>
    </div>
  );
}

// ===================================================================
// REGISTER
// ===================================================================
export function RegisterStage() {
  const { form, setForm, fillDemoData, completeStage } = useDemo();
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.displayName.trim() || !form.contentTitle.trim() || !form.officialUsername.trim()) {
      setError("Please complete display name, content title, and official username.");
      return;
    }
    if (!form.ownershipConfirmed) {
      setError("Please confirm you own this content.");
      return;
    }
    setError("");
    completeStage("register", "fingerprint");
  }

  const inputClass =
    "w-full rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus-visible:border-[var(--monitoring)]";

  return (
    <StageShell
      eyebrow="Step 1 · Register"
      title="Register your original content"
      description="Tell us who you are and what you're protecting. This becomes the trusted source of truth."
      accent="green"
    >
      <Spotlight className="glass glass-lit rounded-2xl p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="chip chip-green">
            <ShieldCheck className="h-3.5 w-3.5" /> Ownership-confirmed registration
          </span>
          <GhostButton type="button" onClick={fillDemoData}>
            <Sparkles className="h-4 w-4" /> Fill Demo Data
          </GhostButton>
        </div>

        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label className="text-xs font-semibold text-[var(--text-soft)]">
            Display name
            <input
              className={`mt-1.5 ${inputClass}`}
              value={form.displayName}
              onChange={(e) => setForm({ displayName: e.target.value })}
              placeholder="Le Bong"
            />
          </label>
          <label className="text-xs font-semibold text-[var(--text-soft)]">
            Content title
            <input
              className={`mt-1.5 ${inputClass}`}
              value={form.contentTitle}
              onChange={(e) => setForm({ contentTitle: e.target.value })}
              placeholder="GlowSkin Summer Campaign"
            />
          </label>
          <label className="text-xs font-semibold text-[var(--text-soft)]">
            Content type
            <select
              className={`mt-1.5 ${inputClass}`}
              value={form.contentType}
              onChange={(e) => setForm({ contentType: e.target.value as typeof form.contentType })}
            >
              <option>Video</option>
              <option>Image</option>
              <option>Audio</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-[var(--text-soft)]">
            Demo media file
            <select
              className={`mt-1.5 ${inputClass}`}
              value={form.fileName || "glowskin-summer-campaign.mp4"}
              onChange={(e) => setForm({ fileName: e.target.value })}
            >
              <option>glowskin-summer-campaign.mp4</option>
              <option>studio-tour-final.mp4</option>
              <option>skincare-routine-2026.mp4</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-[var(--text-soft)]">
            Original platform
            <select
              className={`mt-1.5 ${inputClass}`}
              value={form.originalPlatform}
              onChange={(e) => setForm({ originalPlatform: e.target.value })}
            >
              {["YouTube", "TikTok", "Instagram", "X", "Facebook"].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-[var(--text-soft)]">
            Official username
            <input
              className={`mt-1.5 ${inputClass}`}
              value={form.officialUsername}
              onChange={(e) => setForm({ officialUsername: e.target.value })}
              placeholder="@LeBong"
            />
          </label>
          <label className="text-xs font-semibold text-[var(--text-soft)]">
            Publication date
            <input
              type="date"
              className={`mt-1.5 ${inputClass}`}
              value={form.publicationDate}
              onChange={(e) => setForm({ publicationDate: e.target.value })}
            />
          </label>
          <label className="text-xs font-semibold text-[var(--text-soft)]">
            Sponsor (optional)
            <input
              className={`mt-1.5 ${inputClass}`}
              value={form.sponsor}
              onChange={(e) => setForm({ sponsor: e.target.value })}
              placeholder="GlowSkin"
            />
          </label>

          <label className="flex items-center gap-2 text-sm text-[var(--text-soft)] sm:col-span-2">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[var(--authentic)]"
              checked={form.ownershipConfirmed}
              onChange={(e) => setForm({ ownershipConfirmed: e.target.checked })}
            />
            I confirm I own this content and have the right to register it.
          </label>

          {error && (
            <div role="alert" className="chip chip-critical sm:col-span-2">
              <AlertTriangle className="h-3.5 w-3.5" /> {error}
            </div>
          )}

          <div className="sm:col-span-2">
            <PrimaryButton type="submit">
              <Upload className="h-4 w-4" /> Register and Protect Content
            </PrimaryButton>
          </div>
        </form>
      </Spotlight>
    </StageShell>
  );
}

// ===================================================================
// FINGERPRINT
// ===================================================================
export function FingerprintStage() {
  const { fingerprint, generateFingerprint, completeStage } = useDemo();
  const [running, setRunning] = useState(true);
  const [done, setDone] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void generateFingerprint();
  }, [generateFingerprint]);

  return (
    <StageShell
      eyebrow="Step 2 · Fingerprint"
      title="Generating trusted fingerprints"
      description="A real SHA-256 plus simulated perceptual and identity references protect this content."
      accent="purple"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Spotlight className="glass glass-lit rounded-2xl p-6">
          <ProcessLog
            steps={FINGERPRINT_STEPS}
            running={running}
            accent="purple"
            onComplete={() => {
              setRunning(false);
              setDone(true);
            }}
          />
        </Spotlight>

        <Spotlight
          className={`glass rounded-2xl p-6 transition ${done ? "glow-purple" : "opacity-70"}`}
        >
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[var(--fingerprint)]">
            <Fingerprint className="h-4 w-4" /> Ownership record
          </div>
          {fingerprint ? (
            <div className="space-y-0.5">
              <FieldRow label="SHA-256" value={`${fingerprint.sha256.slice(0, 24)}…`} mono tip={{ term: "SHA-256", text: GLOSSARY["SHA-256"] }} />
              <FieldRow label="Video fingerprint" value={fingerprint.videoFingerprint} mono tip={{ term: "Video fingerprint", text: GLOSSARY["Video fingerprint"] }} />
              <FieldRow label="Audio fingerprint" value={fingerprint.audioFingerprint} mono tip={{ term: "Audio fingerprint", text: GLOSSARY["Audio fingerprint"] }} />
              <FieldRow label="Face reference" value={fingerprint.faceReference} mono />
              <FieldRow label="Voice reference" value={fingerprint.voiceReference} mono />
              <FieldRow label="File" value={`${fingerprint.fileName} · ${fingerprint.fileSize}`} />
              <FieldRow label="Registration ID" value={fingerprint.registrationId} mono />
              <FieldRow label="Timestamp" value={fingerprint.timestamp} />
              <FieldRow label="Ownership" value={fingerprint.ownershipStatus} />
            </div>
          ) : (
            <div className="text-sm text-[var(--text-muted)]">Preparing record…</div>
          )}
        </Spotlight>
      </div>

      <div className="flex justify-end">
        <PrimaryButton disabled={!done} onClick={() => completeStage("fingerprint", "monitor")}>
          <Radar className="h-4 w-4" /> Start Platform Monitoring
        </PrimaryButton>
      </div>
    </StageShell>
  );
}

// ===================================================================
// MONITOR
// ===================================================================
export function MonitorStage() {
  const { monitoringStatus, findings, startMonitoring, finishMonitoring, selectFinding, setStage } =
    useDemo();
  const [lit, setLit] = useState(0);
  const started = useRef(false);
  const findingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    startMonitoring();
  }, [startMonitoring]);

  const scanning = monitoringStatus === "scanning";
  const complete = monitoringStatus === "complete";

  // Bring the findings into view once the scan resolves so the payoff is never missed.
  useEffect(() => {
    if (complete && findingsRef.current) {
      findingsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [complete]);

  function openCritical() {
    selectFinding(CRITICAL_FINDING_ID);
    setStage("review");
  }

  return (
    <StageShell
      eyebrow="Step 3 · Monitor"
      title="Scanning public platforms"
      description="A simulated observatory checks public sources for unauthorised use of this identity."
      accent="cyan"
    >
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Spotlight className="glass glass-lit rounded-2xl p-6">
          <MonitoringRadar
            scanning={scanning}
            activatedCount={complete ? PLATFORMS.length : lit}
            threat={complete || lit >= PLATFORMS.length}
          />
        </Spotlight>
        <Spotlight className="glass rounded-2xl p-6">
          <ProcessLog
            steps={MONITOR_STEPS}
            running={scanning}
            accent="cyan"
            onStep={(i) => setLit(Math.min(PLATFORMS.length, i + 1))}
            onComplete={finishMonitoring}
          />
        </Spotlight>
      </div>

      {complete && (
        <Reveal>
          <div ref={findingsRef} className="scroll-mt-28" />
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--critical)]">
            <AlertTriangle className="h-4 w-4" />
            <Glitch text="Suspicious content detected" trigger="found" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {findings.map((f) => (
              <ThreatCard
                key={f.id}
                finding={f}
                onOpen={
                  f.id === CRITICAL_FINDING_ID
                    ? openCritical
                    : f.classification === "AUTHENTIC"
                      ? undefined
                      : () => {
                          selectFinding(f.id);
                          setStage("review");
                        }
                }
              />
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <CriticalButton onClick={openCritical}>
              Open Critical Finding <ArrowRight className="h-4 w-4" />
            </CriticalButton>
          </div>
        </Reveal>
      )}
    </StageShell>
  );
}

// ===================================================================
// REVIEW (threat review)
// ===================================================================
function Score({ label, value, term }: { label: string; value: number; term: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
        <span className="flex items-center gap-1.5">
          {label} <InfoTip term={term} text={GLOSSARY[term]} />
        </span>
        <span className="font-mono text-sm font-bold text-[var(--text)]">{value}%</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-[var(--critical)]" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function ReviewStage() {
  const { selectedFindingId, completeStage, setStage } = useDemo();
  const finding =
    FINDINGS.find((f) => f.id === selectedFindingId) ??
    FINDINGS.find((f) => f.id === CRITICAL_FINDING_ID)!;
  const isCritical = finding.classification === "LIKELY_DEEPFAKE";

  return (
    <StageShell
      eyebrow="Step 4 · Review"
      title="Threat review"
      description="Evidence comparing the suspicious content against the registered original."
      accent="red"
    >
      {/* preview comparison */}
      <div className="grid gap-4 md:grid-cols-2">
        <Spotlight className="glass sev-authentic sev-card rounded-2xl p-5">
          <div className="chip chip-green mb-3">Original content</div>
          <div className="grid h-32 place-items-center rounded-xl bg-gradient-to-br from-[rgba(52,211,153,0.15)] to-transparent text-[var(--authentic)]">
            <Camera className="h-8 w-8" />
          </div>
          <FieldRow label="Platform" value="YouTube · @LeBong" />
          <FieldRow label="Source" value="Official" />
        </Spotlight>
        <Spotlight className={`glass sev-critical sev-card rounded-2xl p-5 ${isCritical ? "glow-critical" : ""}`}>
          <div className="chip chip-critical mb-3">
            <Glitch text="Suspicious content" trigger={finding.id} />
          </div>
          <div className="grid h-32 place-items-center rounded-xl bg-gradient-to-br from-[rgba(251,90,126,0.18)] to-transparent text-[var(--critical)]">
            <AlertTriangle className="h-8 w-8" />
          </div>
          <FieldRow label="Platform" value={`${finding.platform} · ${finding.account}`} />
          <FieldRow label="Source" value={finding.source} />
          <FieldRow label="Detected" value={new Date(finding.detectedAt).toLocaleString()} />
        </Spotlight>
      </div>

      {/* classification banner */}
      <Spotlight className="glass glass-lit rounded-2xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Classification
            </div>
            <div className="mt-1 text-3xl font-bold text-[var(--critical)]">
              <Glitch text={classificationLabel(finding.classification)} trigger={finding.id} />
            </div>
          </div>
          <span className="chip chip-critical text-sm">{finding.risk} risk</span>
        </div>

        {isCritical && (
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <Score label="Face match" value={finding.faceMatch ?? 0} term="Face match" />
            <Score label="Voice match" value={finding.voiceMatch ?? 0} term="Voice match" />
            <Score label="Deepfake" value={finding.deepfakeProbability ?? 0} term="Deepfake probability" />
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-3 text-xs">
          <FieldRow label="Video / audio comparison" value="Re-encoded copy detected" />
          <span className="chip">
            Sponsor validation <InfoTip term="Sponsor validation" text={GLOSSARY["Sponsor validation"]} />
            <span className="ml-1 text-[var(--critical)]">{finding.sponsorValidation ?? "Not registered"}</span>
          </span>
        </div>
      </Spotlight>

      {/* why flagged */}
      <Spotlight className="glass rounded-2xl p-6">
        <h2 className="text-lg font-bold text-[var(--text)]">Why this content was flagged</h2>
        <ul className="mt-3 space-y-2">
          {DEEPFAKE_REASONS.map((r) => (
            <li key={r} className="flex items-start gap-2 text-sm text-[var(--text-soft)]">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--critical)]" />
              {r}
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-xl border border-[var(--line-strong)] bg-[rgba(251,90,126,0.08)] p-4 text-sm font-semibold text-[var(--text)]">
          {DEEPFAKE_CONCLUSION}
        </div>
      </Spotlight>

      <div className="flex flex-wrap justify-between gap-3">
        <GhostButton onClick={() => setStage("monitor")}>Back to findings</GhostButton>
        <CriticalButton onClick={() => completeStage("review", "report")}>
          <FileText className="h-4 w-4" /> Report as Incident
        </CriticalButton>
      </div>
    </StageShell>
  );
}

// ===================================================================
// REPORT
// ===================================================================
export function ReportStage() {
  const { selectedFindingId, submitIncident } = useDemo();
  const finding =
    FINDINGS.find((f) => f.id === selectedFindingId) ??
    FINDINGS.find((f) => f.id === CRITICAL_FINDING_ID)!;

  const [actions, setActions] = useState<string[]>([...REQUESTED_ACTIONS]);
  const [evidence, setEvidence] = useState<string[]>([...EVIDENCE_ITEMS]);

  const inputClass =
    "w-full rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] px-3 py-2.5 text-sm text-[var(--text)]";

  function toggle(list: string[], set: (v: string[]) => void, item: string) {
    set(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  }

  return (
    <StageShell
      eyebrow="Step 5 · Report"
      title="Report the incident"
      description="Pre-filled from the selected finding. Choose the actions and evidence to include."
      accent="blue"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submitIncident();
        }}
        className="grid gap-6 lg:grid-cols-2"
      >
        <Spotlight className="glass glass-lit rounded-2xl p-6">
          <div className="space-y-4">
            <label className="block text-xs font-semibold text-[var(--text-soft)]">
              Incident title
              <input
                className={`mt-1.5 ${inputClass}`}
                defaultValue={`Deepfake sponsorship impersonating ${finding.account}`}
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs font-semibold text-[var(--text-soft)]">
                Category
                <select className={`mt-1.5 ${inputClass}`} defaultValue="Likely deepfake">
                  <option>Likely deepfake</option>
                  <option>Unauthorised redistribution</option>
                  <option>Impersonation</option>
                </select>
              </label>
              <label className="block text-xs font-semibold text-[var(--text-soft)]">
                Platform
                <input className={`mt-1.5 ${inputClass}`} defaultValue={finding.platform} />
              </label>
            </div>
            <label className="block text-xs font-semibold text-[var(--text-soft)]">
              Suspicious URL or account
              <input
                className={`mt-1.5 ${inputClass}`}
                defaultValue={`${finding.platform.toLowerCase()}.com/${finding.account.replace("@", "")}`}
              />
            </label>
            <label className="block text-xs font-semibold text-[var(--text-soft)]">
              Description
              <textarea
                rows={3}
                className={`mt-1.5 ${inputClass}`}
                defaultValue={`A fake sponsorship advertisement on ${finding.platform} uses the creator's face and voice. Deepfake probability ${finding.deepfakeProbability ?? 94}%. Sponsor not registered.`}
              />
            </label>
            <label className="block text-xs font-semibold text-[var(--text-soft)]">
              Reported impact
              <input className={`mt-1.5 ${inputClass}`} defaultValue="Brand & audience trust at risk" />
            </label>
          </div>
        </Spotlight>

        <div className="space-y-6">
          <Spotlight className="glass rounded-2xl p-6">
            <h3 className="text-sm font-bold text-[var(--text)]">Requested actions</h3>
            <div className="mt-3 space-y-2">
              {REQUESTED_ACTIONS.map((a) => (
                <label key={a} className="flex items-center gap-2 text-sm text-[var(--text-soft)]">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-[var(--incident)]"
                    checked={actions.includes(a)}
                    onChange={() => toggle(actions, setActions, a)}
                  />
                  {a}
                </label>
              ))}
            </div>
          </Spotlight>
          <Spotlight className="glass rounded-2xl p-6">
            <h3 className="text-sm font-bold text-[var(--text)]">Evidence selection</h3>
            <div className="mt-3 space-y-2">
              {EVIDENCE_ITEMS.map((a) => (
                <label key={a} className="flex items-center gap-2 text-xs text-[var(--text-soft)]">
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-[var(--incident)]"
                    checked={evidence.includes(a)}
                    onChange={() => toggle(evidence, setEvidence, a)}
                  />
                  {a}
                </label>
              ))}
            </div>
          </Spotlight>
        </div>

        <div className="lg:col-span-2">
          <PrimaryButton type="submit">
            <Send className="h-4 w-4" /> Submit Incident Report
          </PrimaryButton>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Nothing is sent to a real platform — this prepares a demonstration incident package.
          </p>
        </div>
      </form>
    </StageShell>
  );
}

// ===================================================================
// COMPLETE
// ===================================================================
export function CompleteStage() {
  const { reset, setStage } = useDemo();

  function downloadReport() {
    const content = [
      "CreatorTrust Shield — Mock Evidence Report",
      "(Demonstration artefact — not a real legal document)",
      "",
      `Incident ID: ${INCIDENT_RESULT.incidentId}`,
      `Priority: ${INCIDENT_RESULT.priority}`,
      `Status: ${INCIDENT_RESULT.status}`,
      `Recommended action: ${INCIDENT_RESULT.recommendedAction}`,
      "",
      "Evidence attached:",
      ...EVIDENCE_ITEMS.map((e) => `  - ${e}`),
      "",
      "All detection, monitoring, fingerprinting, and AI results are simulated.",
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${INCIDENT_RESULT.incidentId}-evidence.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <StageShell eyebrow="Complete" title="Incident Report Created" accent="blue">
      <Spotlight className="glass glass-lit glow-green rounded-2xl p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-[var(--authentic)]" />
        <h2 className="mt-4 text-2xl font-bold text-[var(--text)]">{INCIDENT_RESULT.incidentId}</h2>
        <div className="mx-auto mt-4 max-w-md space-y-0.5 text-left">
          <FieldRow label="Priority" value={INCIDENT_RESULT.priority} />
          <FieldRow label="Evidence attached" value={`${INCIDENT_RESULT.evidenceCount} items`} />
          <FieldRow label="Recommended action" value={INCIDENT_RESULT.recommendedAction} />
          <FieldRow label="Status" value={INCIDENT_RESULT.status} />
        </div>
      </Spotlight>

      <div className="flex flex-wrap justify-center gap-3">
        <GhostButton onClick={downloadReport}>
          <Download className="h-4 w-4" /> Download Mock Evidence Report
        </GhostButton>
        <GhostButton onClick={() => setStage("monitor")}>
          <Radar className="h-4 w-4" /> Return to Monitoring
        </GhostButton>
        <PrimaryButton onClick={reset}>
          <Play className="h-4 w-4" /> Restart Demo
        </PrimaryButton>
      </div>
      <p className="text-center text-xs text-[var(--text-muted)]">
        Incident actions are demonstration artefacts. Nothing was sent to a real platform.
      </p>
    </StageShell>
  );
}
