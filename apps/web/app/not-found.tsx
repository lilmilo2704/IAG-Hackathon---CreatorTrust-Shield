import { ArrowLeft, SearchX } from "lucide-react";
import Link from "next/link";

import { Card, PageContainer } from "@/components/ui";

export default function NotFound() {
  return (
    <PageContainer>
      <Card className="grid min-h-[60vh] place-items-center p-8 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg bg-slate-100 text-slate-600">
            <SearchX className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-slate-950">Prototype route not found</h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            This demo includes the creator registry, original-content vault, monitoring, analysis, and incident response workflow.
          </p>
          <Link href="/dashboard" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-bold text-white">
            <ArrowLeft className="h-4 w-4" />
            Back to dashboard
          </Link>
        </div>
      </Card>
    </PageContainer>
  );
}
