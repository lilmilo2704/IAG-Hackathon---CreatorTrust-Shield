from __future__ import annotations

from datetime import UTC, datetime

from app.models.domain import ClaimAssessment, ClaimAssessmentRequest
from app.services.demo_state import state

COVERAGE_RATE = 0.8


def get_claim(incident_id: str) -> ClaimAssessment | None:
    return state.claims.get(incident_id)


def assess_claim(request: ClaimAssessmentRequest) -> ClaimAssessment:
    incident = state.incidents.get(request.incident_id)
    if incident is None:
        raise KeyError(request.incident_id)

    claimed_loss = round(request.losses.total, 2)
    incident_verified = incident.analysis.classification.value == "LIKELY_DEEPFAKE"

    if not incident_verified:
        status = "MORE_EVIDENCE_REQUIRED"
        eligible_amount = 0.0
        explanation = (
            "The current evidence does not yet verify a covered deepfake incident. "
            "Manual review or additional evidence is required."
        )
    elif claimed_loss <= 0:
        status = "MORE_EVIDENCE_REQUIRED"
        eligible_amount = 0.0
        explanation = "Verified incident, but measurable financial loss has not been entered."
    else:
        status = "ELIGIBLE_FOR_REVIEW"
        eligible_amount = round(claimed_loss * COVERAGE_RATE, 2)
        explanation = (
            "The prototype has compiled a verified incident and measurable loss for "
            "review by an insurance claims specialist. This is not automatic approval."
        )

    assessment = ClaimAssessment(
        incident_id=request.incident_id,
        incident_verified=incident_verified,
        covered_event="AI Creator Impersonation",
        claimed_loss=claimed_loss,
        eligible_amount=eligible_amount,
        claim_status=status,
        explanation=explanation,
        assessed_at=datetime.now(UTC),
    )
    state.claims[request.incident_id] = assessment
    return assessment
