from fastapi import APIRouter, HTTPException

from app.models.domain import ClaimAssessment, ClaimAssessmentRequest
from app.services.mock_insurance_engine import assess_claim

router = APIRouter(prefix="/claims", tags=["claims"])


@router.post("/assess", response_model=ClaimAssessment)
def assess(request: ClaimAssessmentRequest) -> ClaimAssessment:
    try:
        return assess_claim(request)
    except KeyError as error:
        raise HTTPException(status_code=404, detail="Incident not found") from error
