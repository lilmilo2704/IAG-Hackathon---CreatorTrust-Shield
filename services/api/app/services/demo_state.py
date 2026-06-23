from __future__ import annotations

from app.models.domain import Incident, MonitoringFinding, RegisteredContent


class DemoState:
    def __init__(self) -> None:
        self.findings: dict[str, MonitoringFinding] = {}
        self.incidents: dict[str, Incident] = {}
        self.registered_content: list[RegisteredContent] = []

    def reset(self) -> None:
        self.findings.clear()
        self.incidents.clear()
        self.registered_content.clear()


state = DemoState()
