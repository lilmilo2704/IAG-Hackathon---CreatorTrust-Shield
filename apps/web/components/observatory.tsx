"use client";

import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { Check, HelpCircle, ShieldCheck } from "lucide-react";

import {
  classChipClass,
  classificationLabel,
  riskChipClass,
  severityClass,
  type Finding,
} from "@/lib/demo-data";

// ---------- Spotlight card (pointer-following glow, no rerenders) ----------
export function Spotlight({
  children,
  className = "",
  as = "div",
  ...rest
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "button" | "section";
} & HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  function onMove(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  }

  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      onPointerMove={onMove}
      className={`spotlight ${className}`}
      {...(rest as HTMLAttributes<HTMLDivElement>)}
    >
      {children}
    </Tag>
  );
}

// ---------- Controlled glitch text ----------
export function Glitch({
  text,
  trigger,
  className = "",
}: {
  text: string;
  trigger?: unknown;
  className?: string;
}) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    setOn(true);
    const t = setTimeout(() => setOn(false), 450);
    return () => clearTimeout(t);
  }, [trigger]);

  return (
    <span
      className={`glitch ${className}`}
      data-text={text}
      data-glitch={on ? "on" : "off"}
    >
      {text}
    </span>
  );
}

// ---------- Accessible technical tooltip ----------
export function InfoTip({ term, text }: { term: string; text: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        aria-label={`What is ${term}?`}
        className="inline-grid h-4 w-4 place-items-center rounded-full text-[var(--text-muted)] hover:text-[var(--monitoring)]"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        <HelpCircle className="h-4 w-4" />
      </button>
      {open && (
        <span
          role="tooltip"
          className="glass glass-strong absolute bottom-full left-1/2 z-50 mb-2 w-60 -translate-x-1/2 rounded-lg p-3 text-xs leading-5 text-[var(--text-soft)] shadow-xl"
        >
          <span className="block font-semibold text-[var(--text)]">{term}</span>
          {text}
        </span>
      )}
    </span>
  );
}

// ---------- Scroll-reveal wrapper ----------
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}

// ---------- Buttons ----------
export function PrimaryButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`btn btn-primary ${className}`} {...props}>
      {children}
    </button>
  );
}
export function CriticalButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`btn btn-critical ${className}`} {...props}>
      {children}
    </button>
  );
}
export function GhostButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`btn btn-ghost ${className}`} {...props}>
      {children}
    </button>
  );
}

// ---------- Workflow stepper ----------
export type FlowState =
  | "completed"
  | "active"
  | "pending"
  | "threat"
  | "reported";

export interface FlowStep {
  key: string;
  label: string;
  state: FlowState;
}

const flowDot: Record<FlowState, string> = {
  completed: "bg-[var(--authentic)] text-[#04121a]",
  active: "bg-[var(--monitoring)] text-[#04121a] glow-cyan",
  pending: "bg-white/10 text-[var(--text-muted)]",
  threat: "bg-[var(--critical)] text-white glow-critical",
  reported: "bg-[var(--incident)] text-[#04121a]",
};

export function Workflow({ steps }: { steps: FlowStep[] }) {
  return (
    <ol
      className="flex items-start justify-between gap-1"
      aria-label="Demo workflow progress"
    >
      {steps.map((step, i) => (
        <li key={step.key} className="flex flex-1 flex-col items-center gap-1.5 text-center">
          <div className="flex w-full items-center">
            <span className="hidden h-px flex-1 bg-[var(--line)] sm:block" aria-hidden />
            <span
              className={`mx-auto grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold transition ${flowDot[step.state]}`}
            >
              {step.state === "completed" || step.state === "reported" ? (
                <Check className="h-4 w-4" />
              ) : (
                i + 1
              )}
            </span>
            <span className="hidden h-px flex-1 bg-[var(--line)] sm:block" aria-hidden />
          </div>
          <span
            className={`text-[0.62rem] font-semibold leading-tight sm:text-xs ${
              step.state === "pending" ? "text-[var(--text-muted)]" : "text-[var(--text)]"
            }`}
          >
            {step.label}
          </span>
        </li>
      ))}
    </ol>
  );
}

// ---------- Threat card ----------
export function ThreatCard({
  finding,
  selected = false,
  onOpen,
}: {
  finding: Finding;
  selected?: boolean;
  onOpen?: () => void;
}) {
  const critical = finding.classification === "LIKELY_DEEPFAKE";
  const nextAction = critical
    ? "Review evidence"
    : finding.classification === "AUTHENTIC"
      ? "No action needed"
      : "Flag for review";

  return (
    <Spotlight
      className={`glass sev-card ${severityClass(finding.classification)} flex h-full flex-col gap-3 rounded-2xl p-5 text-left ${
        critical ? "glow-critical" : ""
      } ${selected ? "ring-2 ring-[var(--monitoring)]" : ""}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={`chip ${classChipClass(finding.classification)}`}>
          {classificationLabel(finding.classification)}
        </span>
        <span className={`chip ${riskChipClass(finding.risk)}`}>{finding.risk}</span>
      </div>

      <div>
        <div className="text-sm font-semibold text-[var(--text)]">
          {finding.platform} · {finding.account}
        </div>
        <div className="text-xs text-[var(--text-soft)]">{finding.type}</div>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-muted)]">
        {finding.videoMatch != null && <span>Video {finding.videoMatch}%</span>}
        {finding.faceMatch != null && <span>Face {finding.faceMatch}%</span>}
        {finding.voiceMatch != null && <span>Voice {finding.voiceMatch}%</span>}
        {finding.deepfakeProbability != null && (
          <span className="text-[var(--critical)]">
            Deepfake {finding.deepfakeProbability}%
          </span>
        )}
        <span>Source: {finding.source}</span>
      </div>

      {onOpen && (
        <div className="mt-auto pt-1">
          <button
            type="button"
            onClick={onOpen}
            className={`btn ${critical ? "btn-critical" : "btn-ghost"} w-full`}
          >
            {nextAction}
          </button>
        </div>
      )}
    </Spotlight>
  );
}

// ---------- Field / value ----------
export function FieldRow({
  label,
  value,
  mono = false,
  tip,
}: {
  label: string;
  value: ReactNode;
  mono?: boolean;
  tip?: { term: string; text: string };
}) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] py-2.5 last:border-0">
      <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)]">
        {label}
        {tip && <InfoTip term={tip.term} text={tip.text} />}
      </span>
      <span
        className={`max-w-[60%] truncate text-right text-sm font-semibold text-[var(--text)] ${
          mono ? "font-mono text-[0.78rem] tracking-tight" : ""
        }`}
        title={typeof value === "string" ? value : undefined}
      >
        {value}
      </span>
    </div>
  );
}

// ---------- Prototype indicator ----------
export function PrototypeBadge() {
  return (
    <span className="chip chip-purple" title="All results are simulated, deterministic prototype data.">
      <ShieldCheck className="h-3.5 w-3.5" /> Demo Mode · Prototype
    </span>
  );
}
