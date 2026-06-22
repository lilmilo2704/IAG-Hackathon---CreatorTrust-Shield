from __future__ import annotations

from app.models.domain import ActionResponse, Incident
from app.services.data_store import get_seed_findings
from app.services.demo_state import state
from app.services.mock_deepfake_model import analyse_scenario

ACTION_MESSAGES = {
    "evidence-package": "Evidence package generated for demonstration.",
    "takedown-request": "Platform takedown request prepared for demonstration.",
    "notify-sponsor": "Sponsor notification package prepared for demonstration.",
    "incident-response": "Incident response workflow started.",
    "escalate-insurer": "Incident marked for insurer escalation.",
}


def analyse_finding(finding_id: str) -> Incident:
    finding = state.findings.get(finding_id)
    if finding is None:
        seed_finding_ids = {finding.id for finding in get_seed_findings()}
        if finding_id not in seed_finding_ids:
            raise ValueError(finding_id)
        raise KeyError(finding_id)

    analysis = analyse_scenario(finding_id, finding.scenario_id)
    finding.status = "ANALYSED"

    incident = Incident(
        id=finding_id,
        finding=finding,
        analysis=analysis,
        estimated_reach=385_000 if analysis.risk.value == "CRITICAL" else 28_000,
        estimated_financial_impact=15_000 if analysis.risk.value == "CRITICAL" else 2_500,
        recommended_actions=[
            "Preserve the suspicious content and analysis evidence",
            "Prepare a platform takedown request",
            "Notify any impersonated or affected sponsor",
            "Publish a creator-approved clarification if required",
            "Escalate verified financial loss for insurer review",
        ],
    )
    state.incidents[finding_id] = incident
    return incident


def get_incident(incident_id: str) -> Incident | None:
    return state.incidents.get(incident_id)


def perform_action(incident_id: str, action_name: str) -> ActionResponse:
    incident = state.incidents.get(incident_id)
    if incident is None:
        raise KeyError(incident_id)
    if action_name not in ACTION_MESSAGES:
        raise ValueError(action_name)

    if action_name not in incident.completed_actions:
        incident.completed_actions.append(action_name)

    if action_name == "escalate-insurer":
        incident.status = "ESCALATED_TO_INSURER"
    elif incident.completed_actions:
        incident.status = "MITIGATION_IN_PROGRESS"

    return ActionResponse(
        incident_id=incident_id,
        action=action_name,
        status="COMPLETED",
        message=ACTION_MESSAGES[action_name],
        completed_actions=incident.completed_actions,
    )
