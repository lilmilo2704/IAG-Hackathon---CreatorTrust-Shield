from fastapi import APIRouter, HTTPException

from app.models.domain import ClaimAssessment, ClaimAssessmentRequest, ClaimState
from app.services.mock_insurance_engine import assess_claim, get_claim

router = APIRouter(prefix="/claims", tags=["claims"])


@router.get("/{incident_id}", response_model=ClaimAssessment)
def read_claim(incident_id: str) -> ClaimAssessment:
    claim = get_claim(incident_id)
    if claim is None:
        raise HTTPException(status_code=404, detail="Claim has not been assessed")
    return claim


@router.get("/{incident_id}/state", response_model=ClaimState)
def read_claim_state(incident_id: str) -> ClaimState:
    return ClaimState(assessment=get_claim(incident_id))


@router.post("/assess", response_model=ClaimAssessment)
def assess(request: ClaimAssessmentRequest) -> ClaimAssessment:
    try:
        return assess_claim(request)
    except KeyError as error:
        raise HTTPException(status_code=404, detail="Incident not found") from error
