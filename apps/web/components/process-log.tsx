"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";

/**
 * Deterministic step sequence player. Always finishes, is replayable,
 * uses no external calls, and cleans up its timers on unmount.
 */
export function ProcessLog({
  steps,
  stepMs = 520,
  running,
  onStep,
  onComplete,
  accent = "cyan",
}: {
  steps: string[];
  stepMs?: number;
  running: boolean;
  onStep?: (index: number) => void;
  onComplete?: () => void;
  accent?: "cyan" | "purple";
}) {
  const [active, setActive] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const onStepRef = useRef(onStep);
  const onCompleteRef = useRef(onComplete);
  onStepRef.current = onStep;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!running) return;
    setActive(0);
    timers.current.forEach(clearTimeout);
    timers.current = [];

    steps.forEach((_, i) => {
      const t = setTimeout(() => {
        setActive(i + 1);
        onStepRef.current?.(i);
        if (i === steps.length - 1) {
          const done = setTimeout(() => onCompleteRef.current?.(), stepMs);
          timers.current.push(done);
        }
      }, i * stepMs);
      timers.current.push(t);
    });

    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [running, steps, stepMs]);

  const accentText = accent === "purple" ? "text-[var(--fingerprint)]" : "text-[var(--monitoring)]";

  return (
    <ol className="space-y-2" aria-live="polite">
      {steps.map((step, i) => {
        const shown = i < active;
        const isCurrent = i === active - 1 && active < steps.length;
        const isDone = shown && !isCurrent;
        const isFinal = i === steps.length - 1;
        return (
          <li
            key={step}
            className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm transition ${
              shown
                ? "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--text)]"
                : "border-transparent text-[var(--text-muted)] opacity-50"
            }`}
          >
            <span className="grid h-5 w-5 shrink-0 place-items-center">
              {isCurrent ? (
                <Loader2 className={`h-4 w-4 spin ${accentText}`} />
              ) : isDone ? (
                <Check className="h-4 w-4 text-[var(--authentic)]" />
              ) : (
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              )}
            </span>
            <span className={isFinal && shown ? "font-semibold" : ""}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}
