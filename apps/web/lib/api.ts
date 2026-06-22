import type {
  ClaimAssessment,
  ClaimState,
  ClaimLosses,
  Creator,
  Incident,
  MonitoringFinding,
  RegisteredContent,
} from "@/lib/types";

export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api/v1";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail ?? `Request failed with ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const api = {
  health: () => request<{ status: string; service: string }>("/health"),
  creator: (id: string) => request<Creator>(`/creators/${id}`),
  content: (id: string) =>
    request<RegisteredContent[]>(`/creators/${id}/content`),
  scan: () => request<MonitoringFinding[]>("/monitoring/scan", { method: "POST" }),
  findings: () => request<MonitoringFinding[]>("/monitoring/findings"),
  analyse: (findingId: string) =>
    request<Incident>(`/incidents/${findingId}/analyse`, { method: "POST" }),
  incident: (incidentId: string) =>
    request<Incident>(`/incidents/${incidentId}`),
  action: (incidentId: string, actionName: string) =>
    request<{ message: string; completed_actions: string[] }>(
      `/incidents/${incidentId}/actions/${actionName}`,
      { method: "POST" },
    ),
  assessClaim: (incidentId: string, losses: ClaimLosses) =>
    request<ClaimAssessment>("/claims/assess", {
      method: "POST",
      body: JSON.stringify({ incident_id: incidentId, losses }),
    }),
  claim: (incidentId: string) =>
    request<ClaimAssessment>(`/claims/${incidentId}`),
  claimState: (incidentId: string) =>
    request<ClaimState>(`/claims/${incidentId}/state`),
  reset: () => request<{ status: string }>("/demo/reset", { method: "POST" }),
};
