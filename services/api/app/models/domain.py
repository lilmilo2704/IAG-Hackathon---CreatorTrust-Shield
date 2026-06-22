from __future__ import annotations

from datetime import datetime
from enum import StrEnum
from typing import Literal

from pydantic import BaseModel, Field


class Classification(StrEnum):
    AUTHENTIC = "AUTHENTIC"
    UNAUTHORIZED_REUPLOAD = "UNAUTHORIZED_REUPLOAD"
    SUSPICIOUS = "SUSPICIOUS"
    LIKELY_DEEPFAKE = "LIKELY_DEEPFAKE"


class RiskLevel(StrEnum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"
    CRITICAL = "CRITICAL"


class OfficialAccount(BaseModel):
    platform: str
    handle: str
    url: str
    verified: bool = True


class Sponsor(BaseModel):
    name: str
    category: str
    status: Literal["ACTIVE", "PAST"] = "ACTIVE"


class Creator(BaseModel):
    id: str
    name: str
    brand_name: str
    initials: str
    website: str
    email: str
    bio: str
    verification_status: Literal["VERIFIED", "PENDING"]
    registered_at: datetime
    official_accounts: list[OfficialAccount]
    sponsors: list[Sponsor]


class RegisteredContent(BaseModel):
    id: str
    creator_id: str
    title: str
    content_type: Literal["VIDEO", "IMAGE", "AUDIO"]
    original_platform: str
    source_url: str
    registered_at: datetime
    sha256: str
    video_fingerprint: str | None = None
    audio_fingerprint: str | None = None
    face_reference_status: Literal["REGISTERED", "NOT_APPLICABLE"]
    voice_reference_status: Literal["REGISTERED", "NOT_APPLICABLE"]


class MonitoringFinding(BaseModel):
    id: str
    creator_id: str
    scenario_id: str
    platform: str
    account_name: str
    content_title: str
    content_type: str
    summary: str
    detected_at: datetime
    preview_label: str
    expected_classification: Classification
    expected_risk: RiskLevel
    status: Literal["PENDING_ANALYSIS", "ANALYSED"] = "PENDING_ANALYSIS"


class EvidenceItem(BaseModel):
    label: str
    value: str
    state: Literal["positive", "warning", "danger", "neutral"]
    explanation: str


class AnalysisResult(BaseModel):
    finding_id: str
    scenario_id: str
    official_source: bool
    fingerprint_match: int = Field(ge=0, le=100)
    face_match: int = Field(ge=0, le=100)
    voice_match: int = Field(ge=0, le=100)
    sponsorship_valid: bool
    deepfake_probability: int = Field(ge=0, le=100)
    facial_manipulation_score: int = Field(ge=0, le=100)
    voice_clone_score: int = Field(ge=0, le=100)
    lip_sync_anomaly_score: int = Field(ge=0, le=100)
    authenticity_score: int = Field(ge=0, le=100)
    classification: Classification
    risk: RiskLevel
    registry_evidence: list[EvidenceItem]
    ai_evidence: list[EvidenceItem]
    rationale: str
    analysed_at: datetime


class Incident(BaseModel):
    id: str
    finding: MonitoringFinding
    analysis: AnalysisResult
    estimated_reach: int
    estimated_financial_impact: int
    recommended_actions: list[str]
    completed_actions: list[str] = Field(default_factory=list)
    status: Literal["OPEN", "MITIGATION_IN_PROGRESS", "ESCALATED_TO_INSURER"] = "OPEN"


class ActionResponse(BaseModel):
    incident_id: str
    action: str
    status: str
    message: str
    completed_actions: list[str]


class ClaimLosses(BaseModel):
    lost_sponsorship: float = Field(default=0, ge=0)
    demonetisation: float = Field(default=0, ge=0)
    legal_costs: float = Field(default=0, ge=0)
    takedown_costs: float = Field(default=0, ge=0)
    investigation_costs: float = Field(default=0, ge=0)
    crisis_communication: float = Field(default=0, ge=0)

    @property
    def total(self) -> float:
        return sum(self.model_dump().values())


class ClaimAssessmentRequest(BaseModel):
    incident_id: str
    losses: ClaimLosses


class ClaimAssessment(BaseModel):
    incident_id: str
    incident_verified: bool
    covered_event: str
    claimed_loss: float
    eligible_amount: float
    claim_status: Literal[
        "NOT_ELIGIBLE", "MORE_EVIDENCE_REQUIRED", "ELIGIBLE_FOR_REVIEW"
    ]
    explanation: str
    assessed_at: datetime


class ClaimState(BaseModel):
    assessment: ClaimAssessment | None = None
