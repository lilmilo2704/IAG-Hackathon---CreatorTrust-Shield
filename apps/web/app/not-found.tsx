import { ArrowLeft, SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-4 text-center">
      <div className="glass glass-lit max-w-md rounded-2xl p-8">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-xl bg-white/5 text-[var(--monitoring)]">
          <SearchX className="h-8 w-8" />
        </div>
        <h1 className="mt-5 text-2xl font-bold text-[var(--text)]">Route not found</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[var(--text-soft)]">
          The full demonstration lives on the home page: register, fingerprint, monitor, review, and
          report.
        </p>
        <Link href="/" className="btn btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" /> Back to the demo
        </Link>
      </div>
    </div>
  );
}
