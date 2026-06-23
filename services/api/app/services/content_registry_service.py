from __future__ import annotations

from datetime import UTC, datetime
from hashlib import sha256

from app.models.domain import ContentRegistrationRequest, RegisteredContent
from app.services.demo_state import state


def _fingerprint(prefix: str, seed: str) -> str:
    digest = sha256(seed.encode("utf-8")).hexdigest()
    return f"{prefix}_cts_{digest[:4]}_{digest[8:12]}_{digest[20:24]}"


def register_content(creator_id: str, request: ContentRegistrationRequest) -> RegisteredContent:
    sequence = len(state.registered_content) + 1
    seed = "|".join(
        [
            creator_id,
            request.title,
            request.content_type,
            request.original_platform,
            request.file_name or "metadata-only",
            str(request.file_size or 0),
            str(sequence),
        ]
    )
    digest = sha256(seed.encode("utf-8")).hexdigest()
    content_type = request.content_type

    item = RegisteredContent(
        id=f"content-upload-{digest[:10]}",
        creator_id=creator_id,
        title=request.title,
        content_type=content_type,
        original_platform=request.original_platform,
        source_url=request.source_url or "local-demo-upload",
        registered_at=datetime.now(UTC),
        sha256=digest,
        video_fingerprint=_fingerprint("vidfp", seed) if content_type in {"VIDEO", "IMAGE"} else None,
        audio_fingerprint=_fingerprint("audfp", seed) if content_type in {"VIDEO", "AUDIO"} else None,
        face_reference_status="REGISTERED" if content_type in {"VIDEO", "IMAGE"} else "NOT_APPLICABLE",
        voice_reference_status="REGISTERED" if content_type in {"VIDEO", "AUDIO"} else "NOT_APPLICABLE",
        description=request.description or None,
        rights_holder=request.rights_holder or "MayaTech",
        campaign=request.campaign or None,
        tags=[tag.strip() for tag in request.tags if tag.strip()],
        file_name=request.file_name,
        file_size=request.file_size,
    )
    state.registered_content.append(item)
    return item
