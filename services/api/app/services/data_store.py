from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from app.models.domain import Creator, MonitoringFinding, RegisteredContent
from app.services.demo_state import state

DATA_DIR = Path(__file__).resolve().parent.parent / "data"


def _load_json(filename: str) -> Any:
    with (DATA_DIR / filename).open(encoding="utf-8") as file:
        return json.load(file)


def get_creator(creator_id: str) -> Creator | None:
    creators = [Creator.model_validate(item) for item in _load_json("creators.json")]
    return next((creator for creator in creators if creator.id == creator_id), None)


def get_registered_content(creator_id: str) -> list[RegisteredContent]:
    content = [
        RegisteredContent.model_validate(item)
        for item in _load_json("registered_content.json")
    ]
    uploaded = [item for item in state.registered_content if item.creator_id == creator_id]
    return [item for item in content if item.creator_id == creator_id] + uploaded


def get_seed_findings() -> list[MonitoringFinding]:
    return [
        MonitoringFinding.model_validate(item)
        for item in _load_json("findings.json")
    ]


def get_scenario(scenario_id: str) -> dict[str, Any] | None:
    scenarios: list[dict[str, Any]] = _load_json("scenarios.json")
    return next((item for item in scenarios if item["scenario_id"] == scenario_id), None)
