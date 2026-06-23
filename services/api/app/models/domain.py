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
    description: str | None = None
    rights_holder: str | None = None
    campaign: str | None = None
    tags: list[str] = Field(default_factory=list)
    file_name: str | None = None
    file_size: int | None = Field(default=None, ge=0)


class ContentRegistrationRequest(BaseModel):
    title: str = Field(min_length=2, max_length=120)
    content_type: Literal["VIDEO", "IMAGE", "AUDIO"]
    original_platform: str = Field(min_length=2, max_length=80)
    source_url: str = Field(default="local-demo-upload")
    description: str = Field(default="", max_length=400)
    rights_holder: str = Field(default="MayaTech")
    campaign: str = Field(default="Original creator archive", max_length=120)
    tags: list[str] = Field(default_factory=list)
    file_name: str | None = None
    file_size: int | None = Field(default=None, ge=0)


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
    recommended_actions: list[str]
    completed_actions: list[str] = Field(default_factory=list)
    status: Literal["OPEN", "MITIGATION_IN_PROGRESS", "CREATOR_REVIEW_READY"] = "OPEN"


class ActionResponse(BaseModel):
    incident_id: str
    action: str
    status: str
    message: str
    completed_actions: list[str]
