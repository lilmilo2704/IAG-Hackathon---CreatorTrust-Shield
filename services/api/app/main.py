from __future__ import annotations

import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import claims, creators, demo, health, incidents, monitoring

app = FastAPI(
    title="CreatorTrust Shield Prototype API",
    version="0.1.0",
    description=(
        "Deterministic mock services for the CreatorTrust Shield hackathon prototype. "
        "No real AI inference, internet monitoring, or claim approval is performed."
    ),
)

allowed_origins = os.getenv(
    "CREATORTRUST_ALLOWED_ORIGINS", "http://localhost:3000"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in allowed_origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

PREFIX = "/api/v1"
app.include_router(health.router, prefix=PREFIX)
app.include_router(creators.router, prefix=PREFIX)
app.include_router(monitoring.router, prefix=PREFIX)
app.include_router(incidents.router, prefix=PREFIX)
app.include_router(claims.router, prefix=PREFIX)
app.include_router(demo.router, prefix=PREFIX)


@app.get("/")
def root() -> dict[str, str]:
    return {
        "name": "CreatorTrust Shield Prototype API",
        "docs": "/docs",
        "disclosure": "All detection, monitoring, and insurance outputs are simulated.",
    }
