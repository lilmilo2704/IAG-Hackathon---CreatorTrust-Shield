from fastapi import APIRouter

from app.services.demo_state import state

router = APIRouter(prefix="/demo", tags=["demo"])


@router.post("/reset")
def reset() -> dict[str, str]:
    state.reset()
    return {"status": "reset", "message": "Demo state cleared"}
