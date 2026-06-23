"use client";

import {
  BadgeCheck,
  Building2,
  CalendarClock,
  ExternalLink,
  Fingerprint,
  Link2,
  Mic2,
  ScanFace,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Video,
} from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

import {
  Badge,
  Button,
  Card,
  DataTable,
  ErrorNotice,
  LoadingBlock,
  PageContainer,
  PageHeading,
  SectionHeading,
  StatusBadge,
} from "@/components/ui";
import { api } from "@/lib/api";
import type { ContentRegistrationRequest, Creator, RegisteredContent } from "@/lib/types";

const CREATOR_ID = "creator-maya-chen";

const emptyForm: ContentRegistrationRequest = {
  title: "",
  content_type: "VIDEO",
  original_platform: "Local upload",
  source_url: "local-demo-upload",
  description: "",
  rights_holder: "MayaTech",
  campaign: "Original creator archive",
  tags: ["original", "registered"],
};

function shortHash(value: string) {
  return `${value.slice(0, 12)}...${value.slice(-10)}`;
}

function fileSize(value?: number | null) {
  if (!value) return "Metadata only";
  if (value > 1_000_000) return `${(value / 1_000_000).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(value / 1000))} KB`;
}

export default function RegistryPage() {
  const [creator, setCreator] = useState<Creator | null>(null);
  const [content, setContent] = useState<RegisteredContent[]>([]);
  const [form, setForm] = useState<ContentRegistrationRequest>(emptyForm);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [working, setWorking] = useState(false);

  function loadRegistry() {
    return Promise.all([api.creator(CREATOR_ID), api.content(CREATOR_ID)]).then(([creatorData, contentData]) => {
      setCreator(creatorData);
      setContent(contentData);
    });
  }

  useEffect(() => {
    loadRegistry().catch((reason: Error) => setError(reason.message));
  }, []);

  async function registerOriginal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setWorking(true);
    setError("");
    setNotice("");
    try {
      const item = await api.registerContent(CREATOR_ID, {
        ...form,
        title: form.title.trim(),
        file_name: selectedFile?.name ?? null,
        file_size: selectedFile?.size ?? null,
        tags: Array.isArray(form.tags)
          ? form.tags
          : String(form.tags)
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean),
      });
      setContent((current) => [...current, item]);
      setNotice(`${item.title} registered with simulated SHA-256 and identity fingerprints.`);
      setForm(emptyForm);
      setSelectedFile(null);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Content registration failed");
    } finally {
      setWorking(false);
    }
  }

  if (error && !creator) {
    return (
      <PageContainer>
        <ErrorNotice message={`${error}. Start the FastAPI service on port 8000.`} />
      </PageContainer>
    );
  }

  if (!creator) {
    return (
      <PageContainer>
        <LoadingBlock label="Loading trusted creator registry..." />
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <PageHeading
        breadcrumb="Dashboard / Trusted registry"
        eyebrow="Identity source of truth"
        title="Trusted creator registry"
        description="Register official accounts, sponsors, original media, metadata, and simulated fingerprints so suspicious internet content can be compared against a trusted creator identity."
        actions={<Badge className="border-cyan-200 bg-cyan-50 text-cyan-700">Identity vault demo</Badge>}
      />

      {error && <ErrorNotice message={error} />}
      {notice && <Card className="border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">{notice}</Card>}

      <Card className="overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1.05fr_.95fr]">
          <div className="aurora-panel p-6 text-white md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center">
              <div className="grid h-20 w-20 place-items-center rounded-2xl bg-white/10 text-2xl font-bold ring-1 ring-white/20 shadow-2xl shadow-cyan-950/30">
                {creator.initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-bold">{creator.name}</h2>
                  <StatusBadge tone="emerald">
                    <BadgeCheck className="h-3.5 w-3.5" /> Verified identity
                  </StatusBadge>
                </div>
                <p className="mt-1 font-semibold text-cyan-100">{creator.brand_name}</p>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">{creator.bio}</p>
              </div>
            </div>
          </div>
          <div className="grid gap-0 sm:grid-cols-2">
            <div className="border-b border-slate-200 p-5 sm:border-r">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <ExternalLink className="h-4 w-4" /> Official website
              </div>
              <div className="mt-2 break-all text-sm font-semibold text-slate-950">{creator.website}</div>
            </div>
            <div className="border-b border-slate-200 p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Security contact</div>
              <div className="mt-2 break-all text-sm font-semibold text-slate-950">{creator.email}</div>
            </div>
            <div className="border-b border-slate-200 p-5 sm:border-b-0 sm:border-r">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <CalendarClock className="h-4 w-4" /> Registered
              </div>
              <div className="mt-2 text-sm font-semibold text-slate-950">{new Date(creator.registered_at).toLocaleDateString("en-AU")}</div>
            </div>
            <div className="p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Identity references</div>
              <div className="mt-2 flex flex-wrap gap-2">
                <StatusBadge tone="cyan"><ScanFace className="h-3.5 w-3.5" /> Face registered</StatusBadge>
                <StatusBadge tone="cyan"><Mic2 className="h-3.5 w-3.5" /> Voice registered</StatusBadge>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 2xl:grid-cols-[.9fr_1.1fr]">
        <Card className="p-6">
          <SectionHeading
            title="Register original content"
            description="Upload a demo file and metadata. The prototype stores metadata only and generates deterministic simulated fingerprints."
            actions={<Sparkles className="h-5 w-5 text-indigo-600" />}
          />
          <form onSubmit={registerOriginal} className="space-y-4">
            <label className="block rounded-xl border border-dashed border-cyan-300 bg-cyan-50/60 p-5 text-center transition hover:bg-cyan-50">
              <UploadCloud className="mx-auto h-9 w-9 text-cyan-700" />
              <span className="mt-3 block text-sm font-bold text-slate-950">{selectedFile?.name ?? "Choose original content file"}</span>
              <span className="mt-1 block text-xs text-slate-500">{selectedFile ? fileSize(selectedFile.size) : "Video, image, or audio file for demo registration"}</span>
              <input
                type="file"
                accept="video/*,image/*,audio/*"
                className="sr-only"
                onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
              />
            </label>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-semibold text-slate-700">
                Content title
                <input
                  required
                  value={form.title}
                  onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500"
                  placeholder="e.g. Privacy Settings Walkthrough"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                Content type
                <select
                  value={form.content_type}
                  onChange={(event) => setForm((current) => ({ ...current, content_type: event.target.value as ContentRegistrationRequest["content_type"] }))}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500"
                >
                  <option value="VIDEO">Video</option>
                  <option value="IMAGE">Image</option>
                  <option value="AUDIO">Audio</option>
                </select>
              </label>
              <label className="text-sm font-semibold text-slate-700">
                Original platform
                <input
                  value={form.original_platform}
                  onChange={(event) => setForm((current) => ({ ...current, original_platform: event.target.value }))}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                Campaign or collection
                <input
                  value={form.campaign}
                  onChange={(event) => setForm((current) => ({ ...current, campaign: event.target.value }))}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500"
                />
              </label>
            </div>
            <label className="block text-sm font-semibold text-slate-700">
              Metadata notes
              <textarea
                value={form.description}
                onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                className="mt-2 min-h-24 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500"
                placeholder="Describe the original work, rights, or context used for future comparison."
              />
            </label>
            <label className="block text-sm font-semibold text-slate-700">
              Tags
              <input
                value={(form.tags ?? []).join(", ")}
                onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value.split(",").map((tag) => tag.trim()) }))}
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-3 outline-none focus:border-indigo-500"
                placeholder="original, review, product"
              />
            </label>
            <Button type="submit" disabled={working || !form.title.trim()} className="w-full">
              <Fingerprint className="h-4 w-4" />
              {working ? "Registering content..." : "Register content and generate fingerprints"}
            </Button>
          </form>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <SectionHeading
              title="Official accounts"
              description="Only these publishing sources are treated as registered creator channels."
              actions={<Link2 className="h-5 w-5 text-indigo-600" />}
            />
            <DataTable
              columns={["Platform", "Handle", "Verification"]}
              rows={creator.official_accounts.map((account) => [
                <span key="platform" className="font-semibold text-slate-950">{account.platform}</span>,
                <span key="handle">{account.handle}</span>,
                <StatusBadge key="status" tone={account.verified ? "emerald" : "amber"}>{account.verified ? "Verified source" : "Pending"}</StatusBadge>,
              ])}
            />
          </Card>

          <Card className="p-6">
            <SectionHeading
              title="Approved sponsors"
              description="Sponsor validation prevents fake endorsements from looking creator-approved."
              actions={<Building2 className="h-5 w-5 text-indigo-600" />}
            />
            <div className="grid gap-3">
              {creator.sponsors.map((sponsor) => (
                <div key={sponsor.name} className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div>
                    <div className="font-semibold text-slate-950">{sponsor.name}</div>
                    <div className="mt-1 text-sm text-slate-500">{sponsor.category}</div>
                  </div>
                  <StatusBadge tone="indigo">{sponsor.status === "ACTIVE" ? "Active partner" : "Past partner"}</StatusBadge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 p-6">
          <SectionHeading
            title="Original content vault"
            description="Seeded and newly registered originals appear here with metadata and deterministic prototype fingerprints."
            actions={<Badge className="border-cyan-200 bg-cyan-50 text-cyan-700">{content.length} registered assets</Badge>}
          />
        </div>
        <div className="divide-y divide-slate-100">
          {content.map((item) => (
            <div key={item.id} className="grid gap-5 p-6 xl:grid-cols-[.9fr_1.1fr]">
              <div className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Video className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-950">{item.title}</h3>
                  <div className="mt-1 text-sm text-slate-500">{item.original_platform} / {item.content_type} / {fileSize(item.file_size)}</div>
                  {item.description && <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(item.tags ?? []).map((tag) => <StatusBadge key={tag} tone="slate">{tag}</StatusBadge>)}
                    <StatusBadge tone={item.face_reference_status === "REGISTERED" ? "emerald" : "slate"}>
                      <ScanFace className="h-3.5 w-3.5" /> Face {item.face_reference_status.toLowerCase().replace("_", " ")}
                    </StatusBadge>
                    <StatusBadge tone={item.voice_reference_status === "REGISTERED" ? "emerald" : "slate"}>
                      <Mic2 className="h-3.5 w-3.5" /> Voice {item.voice_reference_status.toLowerCase().replace("_", " ")}
                    </StatusBadge>
                  </div>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <Fingerprint className="h-4 w-4" /> SHA-256
                  </div>
                  <div className="mt-2 break-all font-mono text-xs text-slate-700" title={item.sha256}>{shortHash(item.sha256)}</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Video fingerprint</div>
                  <div className="mt-2 break-all font-mono text-xs text-slate-700">{item.video_fingerprint ?? "Not applicable"}</div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Audio fingerprint</div>
                  <div className="mt-2 break-all font-mono text-xs text-slate-700">{item.audio_fingerprint ?? "Not applicable"}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-cyan-200 bg-cyan-50/80 p-5">
        <div className="flex gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700" />
          <p className="text-sm leading-6 text-cyan-900">
            Uploads are metadata-only in this prototype. Fingerprints, face references, and voice references are deterministic demo values that show where future media hashing and identity matching services would connect.
          </p>
        </div>
      </Card>
    </PageContainer>
  );
}
