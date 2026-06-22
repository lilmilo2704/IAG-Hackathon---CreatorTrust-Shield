"use client";

import { BadgeCheck, Building2, Fingerprint, Link2, Mic2, ScanFace, Video } from "lucide-react";
import { useEffect, useState } from "react";

import { Badge, Card, ErrorNotice, LoadingBlock, PageHeading } from "@/components/ui";
import { api } from "@/lib/api";
import type { Creator, RegisteredContent } from "@/lib/types";

const CREATOR_ID = "creator-maya-chen";

export default function RegistryPage() {
  const [creator, setCreator] = useState<Creator | null>(null);
  const [content, setContent] = useState<RegisteredContent[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api.creator(CREATOR_ID), api.content(CREATOR_ID)])
      .then(([creatorData, contentData]) => {
        setCreator(creatorData);
        setContent(contentData);
      })
      .catch((reason: Error) => setError(reason.message));
  }, []);

  if (error) return <ErrorNotice message={`${error}. Start the FastAPI service on port 8000.`} />;
  if (!creator) return <LoadingBlock label="Loading trusted creator registry..." />;

  return (
    <div>
      <PageHeading
        eyebrow="Source of truth"
        title="Trusted creator registry"
        description="Identity, publishing sources, partnerships, and original content are registered before monitoring begins. Fingerprints and identity references shown here are simulated prototype values."
      />

      <Card className="mb-6 overflow-hidden">
        <div className="bg-gradient-to-r from-[#171f39] to-[#4338ca] p-7 text-white">
          <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white/15 text-2xl font-bold ring-1 ring-white/20">{creator.initials}</div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-bold">{creator.name}</h2>
                <Badge className="border-emerald-300/30 bg-emerald-300/15 text-emerald-100">
                  <BadgeCheck className="mr-1 h-3.5 w-3.5" /> Verified identity
                </Badge>
              </div>
              <div className="mt-1 font-semibold text-violet-200">{creator.brand_name}</div>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">{creator.bio}</p>
            </div>
          </div>
        </div>
        <div className="grid divide-y divide-slate-100 md:grid-cols-3 md:divide-x md:divide-y-0">
          <div className="p-5"><div className="text-xs font-bold uppercase tracking-wider text-slate-400">Website</div><div className="mt-2 text-sm font-semibold">{creator.website}</div></div>
          <div className="p-5"><div className="text-xs font-bold uppercase tracking-wider text-slate-400">Security contact</div><div className="mt-2 text-sm font-semibold">{creator.email}</div></div>
          <div className="p-5"><div className="text-xs font-bold uppercase tracking-wider text-slate-400">Identity references</div><div className="mt-2 flex gap-2"><Badge className="border-slate-200 bg-slate-50 text-slate-700"><ScanFace className="mr-1 h-3.5 w-3.5" /> Face registered</Badge><Badge className="border-slate-200 bg-slate-50 text-slate-700"><Mic2 className="mr-1 h-3.5 w-3.5" /> Voice registered</Badge></div></div>
        </div>
      </Card>

      <div className="mb-6 grid gap-6 xl:grid-cols-2">
        <Card className="p-6">
          <div className="mb-5 flex items-center gap-2"><Link2 className="h-5 w-5 text-[#5d52e8]" /><h2 className="font-bold">Official accounts</h2></div>
          <div className="space-y-3">
            {creator.official_accounts.map((account) => (
              <div key={account.platform} className="flex items-center justify-between rounded-xl border border-slate-100 p-4">
                <div><div className="font-semibold">{account.platform}</div><div className="text-sm text-slate-500">{account.handle}</div></div>
                <Badge className="border-emerald-200 bg-emerald-50 text-emerald-700">Registered</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-5 flex items-center gap-2"><Building2 className="h-5 w-5 text-[#5d52e8]" /><h2 className="font-bold">Approved sponsors</h2></div>
          <div className="space-y-3">
            {creator.sponsors.map((sponsor) => (
              <div key={sponsor.name} className="flex items-center justify-between rounded-xl border border-slate-100 p-4">
                <div><div className="font-semibold">{sponsor.name}</div><div className="text-sm text-slate-500">{sponsor.category}</div></div>
                <Badge className="border-violet-200 bg-violet-50 text-violet-700">Active partner</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 p-6">
          <div><h2 className="font-bold">Registered original content</h2><p className="mt-1 text-sm text-slate-500">Simulated verification artefacts used by the comparison engine.</p></div>
          <Badge className="border-amber-200 bg-amber-50 text-amber-700">Prototype simulation</Badge>
        </div>
        <div className="divide-y divide-slate-100">
          {content.map((item) => (
            <div key={item.id} className="grid gap-4 p-6 lg:grid-cols-[1.1fr_1fr]">
              <div className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet-50 text-[#5d52e8]"><Video className="h-5 w-5" /></div>
                <div><div className="font-semibold text-slate-900">{item.title}</div><div className="mt-1 text-sm text-slate-500">{item.original_platform} · {item.content_type}</div><div className="mt-3 flex flex-wrap gap-2"><Badge className="border-slate-200 bg-slate-50 text-slate-600"><ScanFace className="mr-1 h-3.5 w-3.5" /> Face reference</Badge><Badge className="border-slate-200 bg-slate-50 text-slate-600"><Mic2 className="mr-1 h-3.5 w-3.5" /> Voice reference</Badge></div></div>
              </div>
              <div className="space-y-2 rounded-xl bg-slate-50 p-4 font-mono text-xs text-slate-600">
                <div className="flex gap-2"><Fingerprint className="h-4 w-4 shrink-0" /><span className="break-all">SHA-256: {item.sha256}</span></div>
                <div>Video: {item.video_fingerprint}</div>
                <div>Audio: {item.audio_fingerprint}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
