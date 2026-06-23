"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div className="glass glass-lit max-w-md rounded-2xl p-8">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-xl bg-[rgba(251,90,126,0.12)] text-[var(--critical)]">
          <TriangleAlert className="h-8 w-8" />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-[var(--text)]">Something interrupted the demo</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[var(--text-soft)]">
          {error.message || "A frontend error occurred. The demo runs entirely on local data."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button onClick={reset} className="btn btn-primary">
            <RotateCcw className="h-4 w-4" /> Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            Back to the demo
          </Link>
        </div>
      </div>
    </div>
  );
}
