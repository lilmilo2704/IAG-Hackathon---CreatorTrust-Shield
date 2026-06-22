from fastapi import APIRouter, HTTPException

from app.models.domain import Creator, RegisteredContent
from app.services.data_store import get_creator, get_registered_content

router = APIRouter(prefix="/creators", tags=["creators"])


@router.get("/{creator_id}", response_model=Creator)
def read_creator(creator_id: str) -> Creator:
    creator = get_creator(creator_id)
    if creator is None:
        raise HTTPException(status_code=404, detail="Creator not found")
    return creator


@router.get("/{creator_id}/content", response_model=list[RegisteredContent])
def read_creator_content(creator_id: str) -> list[RegisteredContent]:
    creator = get_creator(creator_id)
    if creator is None:
        raise HTTPException(status_code=404, detail="Creator not found")
    return get_registered_content(creator_id)
