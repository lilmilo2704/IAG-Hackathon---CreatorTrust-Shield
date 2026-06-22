from __future__ import annotations

from datetime import UTC, datetime

from app.models.domain import AnalysisResult
from app.services.data_store import get_scenario


def analyse_scenario(finding_id: str, scenario_id: str) -> AnalysisResult:
    scenario = get_scenario(scenario_id)
    if scenario is None:
        raise ValueError(f"Unknown scenario: {scenario_id}")

    return AnalysisResult(
        finding_id=finding_id,
        analysed_at=datetime.now(UTC),
        **scenario,
    )
