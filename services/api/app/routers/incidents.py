from fastapi import APIRouter, HTTPException

from app.models.domain import ActionResponse, Incident
from app.services.incident_service import analyse_finding, get_incident, perform_action

router = APIRouter(prefix="/incidents", tags=["incidents"])


@router.post("/{finding_id}/analyse", response_model=Incident)
def analyse(finding_id: str) -> Incident:
    try:
        return analyse_finding(finding_id)
    except KeyError as error:
        raise HTTPException(
            status_code=404,
            detail="Run the monitoring scan before analysing this finding",
        ) from error
    except ValueError as error:
        raise HTTPException(
            status_code=404,
            detail="Finding not found in seeded demo scenarios",
        ) from error


@router.get("/{incident_id}", response_model=Incident)
def read_incident(incident_id: str) -> Incident:
    incident = get_incident(incident_id)
    if incident is None:
        raise HTTPException(status_code=404, detail="Incident has not been analysed")
    return incident


@router.post("/{incident_id}/actions/{action_name}", response_model=ActionResponse)
def action(incident_id: str, action_name: str) -> ActionResponse:
    try:
        return perform_action(incident_id, action_name)
    except KeyError as error:
        raise HTTPException(status_code=404, detail="Incident not found") from error
    except ValueError as error:
        raise HTTPException(status_code=400, detail="Unsupported action") from error
