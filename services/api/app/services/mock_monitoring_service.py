from app.models.domain import MonitoringFinding
from app.services.data_store import get_seed_findings
from app.services.demo_state import state


def run_scan() -> list[MonitoringFinding]:
    findings = get_seed_findings()
    state.findings = {finding.id: finding for finding in findings}
    return findings


def list_findings() -> list[MonitoringFinding]:
    return list(state.findings.values())
