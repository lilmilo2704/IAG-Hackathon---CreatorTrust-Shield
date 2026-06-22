def test_health(client):
    response = client.get("/api/v1/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "creatortrust-api"}


def test_creator_registry(client):
    response = client.get("/api/v1/creators/creator-maya-chen")
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Maya Chen"
    assert data["verification_status"] == "VERIFIED"
    assert len(data["official_accounts"]) == 3


def test_scan_and_analyse_critical_scenario(client):
    scan = client.post("/api/v1/monitoring/scan")
    assert scan.status_code == 200
    assert len(scan.json()) == 4

    analysis = client.post(
        "/api/v1/incidents/finding-fake-sponsorship/analyse"
    )
    assert analysis.status_code == 200
    data = analysis.json()
    assert data["analysis"]["classification"] == "LIKELY_DEEPFAKE"
    assert data["analysis"]["risk"] == "CRITICAL"
    assert data["analysis"]["deepfake_probability"] == 94


def test_all_required_scenarios_are_deterministic(client):
    client.post("/api/v1/monitoring/scan")

    expected = {
        "finding-authentic-official": ("AUTHENTIC", "LOW"),
        "finding-unauthorized-reupload": ("UNAUTHORIZED_REUPLOAD", "MEDIUM"),
        "finding-fake-sponsorship": ("LIKELY_DEEPFAKE", "CRITICAL"),
        "finding-suspicious-account": ("SUSPICIOUS", "MEDIUM"),
    }

    for finding_id, (classification, risk) in expected.items():
        response = client.post(f"/api/v1/incidents/{finding_id}/analyse")
        assert response.status_code == 200
        data = response.json()
        assert data["analysis"]["classification"] == classification
        assert data["analysis"]["risk"] == risk


def test_actions_are_idempotent(client):
    client.post("/api/v1/monitoring/scan")
    client.post("/api/v1/incidents/finding-fake-sponsorship/analyse")

    first = client.post(
        "/api/v1/incidents/finding-fake-sponsorship/actions/evidence-package"
    )
    second = client.post(
        "/api/v1/incidents/finding-fake-sponsorship/actions/evidence-package"
    )

    assert first.status_code == 200
    assert second.status_code == 200
    assert second.json()["completed_actions"] == ["evidence-package"]


def test_claim_is_review_not_automatic_approval(client):
    client.post("/api/v1/monitoring/scan")
    client.post("/api/v1/incidents/finding-fake-sponsorship/analyse")

    response = client.post(
        "/api/v1/claims/assess",
        json={
            "incident_id": "finding-fake-sponsorship",
            "losses": {
                "lost_sponsorship": 9000,
                "demonetisation": 2500,
                "legal_costs": 2000,
                "takedown_costs": 500,
                "investigation_costs": 750,
                "crisis_communication": 250,
            },
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert data["claimed_loss"] == 15000
    assert data["eligible_amount"] == 12000
    assert data["claim_status"] == "ELIGIBLE_FOR_REVIEW"

    stored = client.get("/api/v1/claims/finding-fake-sponsorship")
    assert stored.status_code == 200
    assert stored.json()["claim_status"] == "ELIGIBLE_FOR_REVIEW"

    state = client.get("/api/v1/claims/finding-fake-sponsorship/state")
    assert state.status_code == 200
    assert state.json()["assessment"]["claim_status"] == "ELIGIBLE_FOR_REVIEW"


def test_non_covered_scenarios_require_more_evidence(client):
    client.post("/api/v1/monitoring/scan")
    for finding_id in [
        "finding-authentic-official",
        "finding-unauthorized-reupload",
        "finding-suspicious-account",
    ]:
        client.post(f"/api/v1/incidents/{finding_id}/analyse")
        response = client.post(
            "/api/v1/claims/assess",
            json={
                "incident_id": finding_id,
                "losses": {
                    "lost_sponsorship": 1000,
                    "demonetisation": 0,
                    "legal_costs": 0,
                    "takedown_costs": 0,
                    "investigation_costs": 0,
                    "crisis_communication": 0,
                },
            },
        )
        assert response.status_code == 200
        data = response.json()
        assert data["claim_status"] == "MORE_EVIDENCE_REQUIRED"
        assert data["eligible_amount"] == 0


def test_reset_clears_claim_state(client):
    client.post("/api/v1/monitoring/scan")
    client.post("/api/v1/incidents/finding-fake-sponsorship/analyse")
    client.post(
        "/api/v1/claims/assess",
        json={
            "incident_id": "finding-fake-sponsorship",
            "losses": {"lost_sponsorship": 1000},
        },
    )

    assert client.get("/api/v1/claims/finding-fake-sponsorship").status_code == 200
    client.post("/api/v1/demo/reset")
    assert client.get("/api/v1/claims/finding-fake-sponsorship").status_code == 404
    assert client.get("/api/v1/claims/finding-fake-sponsorship/state").json() == {
        "assessment": None
    }
