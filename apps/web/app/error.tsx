"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import Link from "next/link";

import { Button, Card, PageContainer } from "@/components/ui";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PageContainer>
      <Card className="grid min-h-[60vh] place-items-center p-8 text-center">
        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg bg-red-50 text-red-700">
            <TriangleAlert className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-slate-950">Something interrupted the prototype</h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            {error.message || "A frontend error occurred while rendering this demo route."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button onClick={reset}>
              <RotateCcw className="h-4 w-4" />
              Try again
            </Button>
            <Link href="/dashboard" className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              Back to dashboard
            </Link>
          </div>
        </div>
      </Card>
    </PageContainer>
  );
}
