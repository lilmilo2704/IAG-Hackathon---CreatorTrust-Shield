import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";

import type { Classification, EvidenceItem, RiskLevel } from "@/lib/types";
import { classificationClasses, humanize, riskClasses } from "@/lib/presentation";

type Tone = "indigo" | "cyan" | "emerald" | "amber" | "red" | "slate";

const toneClasses: Record<Tone, string> = {
  indigo: "border-indigo-200 bg-indigo-50 text-indigo-700",
  cyan: "border-cyan-200 bg-cyan-50 text-cyan-700",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  red: "border-red-200 bg-red-50 text-red-700",
  slate: "border-slate-200 bg-slate-50 text-slate-700",
};

export function PageContainer({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl space-y-7 ${className}`}>{children}</div>;
}

export function Card({ children, className = "", ...props }: HTMLAttributes<HTMLElement> & { children: ReactNode }) {
  return (
    <section className={`card ${className}`} {...props}>
      {children}
    </section>
  );
}

export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex min-h-7 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${className}`}>
      {children}
    </span>
  );
}

export function StatusBadge({ children, tone = "slate", className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  return <Badge className={`${toneClasses[tone]} ${className}`}>{children}</Badge>;
}

export function RiskBadge({ risk }: { risk: RiskLevel }) {
  return <Badge className={riskClasses(risk)}>{risk} risk</Badge>;
}

export function ClassificationBadge({ classification }: { classification: Classification }) {
  return <Badge className={classificationClasses(classification)}>{humanize(classification)}</Badge>;
}

export function Button({ className = "", children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-950/10 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ className = "", children, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
  actions,
  breadcrumb,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  breadcrumb?: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        {breadcrumb && <div className="mb-2 text-xs font-semibold text-slate-500">{breadcrumb}</div>}
        <div className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">{eyebrow}</div>
        <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

export function SectionHeading({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
      <div>
        <h2 className="text-lg font-bold text-slate-950">{title}</h2>
        {description && <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>}
      </div>
      {actions}
    </div>
  );
}

export function MetricCard({
  icon,
  label,
  value,
  detail,
  tone = "indigo",
}: {
  icon?: ReactNode;
  label: string;
  value: ReactNode;
  detail?: string;
  tone?: Tone;
}) {
  const iconTone: Record<Tone, string> = {
    indigo: "bg-indigo-50 text-indigo-600",
    cyan: "bg-cyan-50 text-cyan-700",
    emerald: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
    slate: "bg-slate-100 text-slate-700",
  };

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        {icon && <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${iconTone[tone]}`}>{icon}</div>}
        <div className="text-right text-2xl font-bold tracking-tight text-slate-950">{value}</div>
      </div>
      <div className="text-sm font-semibold text-slate-800">{label}</div>
      {detail && <div className="mt-1 text-xs leading-5 text-slate-500">{detail}</div>}
    </Card>
  );
}

export function ErrorNotice({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-800">
      {message}
    </div>
  );
}

export function LoadingBlock({ label = "Loading prototype data..." }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="card flex min-h-56 items-center justify-center p-8 text-sm font-medium text-slate-500">
      <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600" />
      {label}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <Card className="grid min-h-72 place-items-center p-8 text-center">
      <div>
        {icon && <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg bg-indigo-50 text-indigo-600">{icon}</div>}
        <h2 className="mt-4 text-lg font-bold text-slate-950">{title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">{description}</p>
        {action && <div className="mt-5">{action}</div>}
      </div>
    </Card>
  );
}

export function EvidenceRow({ item }: { item: EvidenceItem }) {
  const styles: Record<EvidenceItem["state"], string> = {
    positive: "border-emerald-200 bg-emerald-50/70",
    warning: "border-amber-200 bg-amber-50/70",
    danger: "border-red-200 bg-red-50/70",
    neutral: "border-slate-200 bg-slate-50",
  };
  const dot: Record<EvidenceItem["state"], string> = {
    positive: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-red-500",
    neutral: "bg-slate-400",
  };

  return (
    <div className={`rounded-lg border p-4 ${styles[item.state]}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dot[item.state]}`} />
          <div className="font-semibold text-slate-950">{item.label}</div>
        </div>
        <div className="shrink-0 text-right text-sm font-bold text-slate-800">{item.value}</div>
      </div>
      <p className="mt-2 text-xs leading-5 text-slate-600">{item.explanation}</p>
    </div>
  );
}

export function Timeline({ items }: { items: { title: string; description: string; meta?: string; complete?: boolean }[] }) {
  return (
    <ol className="space-y-4">
      {items.map((item, index) => (
        <li key={`${item.title}-${index}`} className="grid grid-cols-[1.25rem_1fr] gap-3">
          <div className="flex flex-col items-center">
            <span className={`mt-1 h-3 w-3 rounded-full ${item.complete ? "bg-indigo-600" : "bg-slate-300"}`} />
            {index < items.length - 1 && <span className="mt-2 h-full w-px bg-slate-200" />}
          </div>
          <div className="pb-2">
            <div className="flex flex-wrap items-center gap-2">
              <div className="text-sm font-semibold text-slate-950">{item.title}</div>
              {item.meta && <span className="text-xs font-medium text-slate-500">{item.meta}</span>}
            </div>
            <p className="mt-1 text-sm leading-6 text-slate-500">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[680px] border-separate border-spacing-0 text-left text-sm">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-b border-slate-100">
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className="border-b border-slate-100 px-4 py-4 align-top text-slate-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ConfirmationDialog({
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
  working,
}: {
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  working?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="confirmation-title" aria-describedby="confirmation-description" className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-2xl">
        <h2 id="confirmation-title" className="text-lg font-bold text-slate-950">{title}</h2>
        <p id="confirmation-description" className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <SecondaryButton onClick={onCancel} disabled={working}>Cancel</SecondaryButton>
          <Button onClick={onConfirm} disabled={working}>{working ? "Working..." : confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
