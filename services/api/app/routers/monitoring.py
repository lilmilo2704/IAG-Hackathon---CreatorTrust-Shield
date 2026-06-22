from fastapi import APIRouter

from app.models.domain import MonitoringFinding
from app.services.mock_monitoring_service import list_findings, run_scan

router = APIRouter(prefix="/monitoring", tags=["monitoring"])


@router.post("/scan", response_model=list[MonitoringFinding])
def scan() -> list[MonitoringFinding]:
    return run_scan()


@router.get("/findings", response_model=list[MonitoringFinding])
def findings() -> list[MonitoringFinding]:
    return list_findings()
