from __future__ import annotations

from app.models.domain import ClaimAssessment, Incident, MonitoringFinding


class DemoState:
    def __init__(self) -> None:
        self.findings: dict[str, MonitoringFinding] = {}
        self.incidents: dict[str, Incident] = {}
        self.claims: dict[str, ClaimAssessment] = {}

    def reset(self) -> None:
        self.findings.clear()
        self.incidents.clear()
        self.claims.clear()


state = DemoState()
