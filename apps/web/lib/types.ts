export type Classification =
  | "AUTHENTIC"
  | "UNAUTHORIZED_REUPLOAD"
  | "SUSPICIOUS"
  | "LIKELY_DEEPFAKE";

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface OfficialAccount {
  platform: string;
  handle: string;
  url: string;
  verified: boolean;
}

export interface Sponsor {
  name: string;
  category: string;
  status: "ACTIVE" | "PAST";
}

export interface Creator {
  id: string;
  name: string;
  brand_name: string;
  initials: string;
  website: string;
  email: string;
  bio: string;
  verification_status: "VERIFIED" | "PENDING";
  registered_at: string;
  official_accounts: OfficialAccount[];
  sponsors: Sponsor[];
}

export interface RegisteredContent {
  id: string;
  creator_id: string;
  title: string;
  content_type: "VIDEO" | "IMAGE" | "AUDIO";
  original_platform: string;
  source_url: string;
  registered_at: string;
  sha256: string;
  video_fingerprint?: string;
  audio_fingerprint?: string;
  face_reference_status: "REGISTERED" | "NOT_APPLICABLE";
  voice_reference_status: "REGISTERED" | "NOT_APPLICABLE";
}

export interface MonitoringFinding {
  id: string;
  creator_id: string;
  scenario_id: string;
  platform: string;
  account_name: string;
  content_title: string;
  content_type: string;
  summary: string;
  detected_at: string;
  preview_label: string;
  expected_classification: Classification;
  expected_risk: RiskLevel;
  status: "PENDING_ANALYSIS" | "ANALYSED";
}

export interface EvidenceItem {
  label: string;
  value: string;
  state: "positive" | "warning" | "danger" | "neutral";
  explanation: string;
}

export interface AnalysisResult {
  finding_id: string;
  scenario_id: string;
  official_source: boolean;
  fingerprint_match: number;
  face_match: number;
  voice_match: number;
  sponsorship_valid: boolean;
  deepfake_probability: number;
  facial_manipulation_score: number;
  voice_clone_score: number;
  lip_sync_anomaly_score: number;
  authenticity_score: number;
  classification: Classification;
  risk: RiskLevel;
  registry_evidence: EvidenceItem[];
  ai_evidence: EvidenceItem[];
  rationale: string;
  analysed_at: string;
}

export interface Incident {
  id: string;
  finding: MonitoringFinding;
  analysis: AnalysisResult;
  estimated_reach: number;
  estimated_financial_impact: number;
  recommended_actions: string[];
  completed_actions: string[];
  status: "OPEN" | "MITIGATION_IN_PROGRESS" | "ESCALATED_TO_INSURER";
}

export interface ClaimLosses {
  lost_sponsorship: number;
  demonetisation: number;
  legal_costs: number;
  takedown_costs: number;
  investigation_costs: number;
  crisis_communication: number;
}

export interface ClaimAssessment {
  incident_id: string;
  incident_verified: boolean;
  covered_event: string;
  claimed_loss: number;
  eligible_amount: number;
  claim_status:
    | "NOT_ELIGIBLE"
    | "MORE_EVIDENCE_REQUIRED"
    | "ELIGIBLE_FOR_REVIEW";
  explanation: string;
  assessed_at: string;
}

export interface ClaimState {
  assessment: ClaimAssessment | null;
}
