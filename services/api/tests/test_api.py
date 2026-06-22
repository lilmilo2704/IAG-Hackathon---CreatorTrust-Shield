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
