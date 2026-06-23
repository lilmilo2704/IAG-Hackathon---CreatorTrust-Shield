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


def test_register_original_content_with_metadata(client):
    response = client.post(
        "/api/v1/creators/creator-maya-chen/content",
        json={
            "title": "Hands-on Privacy Settings Walkthrough",
            "content_type": "VIDEO",
            "original_platform": "Local upload",
            "source_url": "local-demo-upload",
            "description": "Original tutorial registered during the demo.",
            "rights_holder": "MayaTech",
            "campaign": "Security basics",
            "tags": ["privacy", "tutorial"],
            "file_name": "privacy-settings.mp4",
            "file_size": 48192000,
        },
    )
    assert response.status_code == 200
    item = response.json()
    assert item["title"] == "Hands-on Privacy Settings Walkthrough"
    assert item["sha256"]
    assert item["video_fingerprint"].startswith("vidfp_cts_")
    assert item["audio_fingerprint"].startswith("audfp_cts_")

    content = client.get("/api/v1/creators/creator-maya-chen/content")
    assert content.status_code == 200
    assert len(content.json()) == 4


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


def test_creator_advisory_action_completes_identity_response(client):
    client.post("/api/v1/monitoring/scan")
    client.post("/api/v1/incidents/finding-fake-sponsorship/analyse")

    response = client.post(
        "/api/v1/incidents/finding-fake-sponsorship/actions/publish-advisory"
    )
    assert response.status_code == 200
    assert response.json()["completed_actions"] == ["publish-advisory"]

    incident = client.get("/api/v1/incidents/finding-fake-sponsorship")
    assert incident.status_code == 200
    assert incident.json()["status"] == "CREATOR_REVIEW_READY"


def test_reset_clears_uploaded_content_and_incident_state(client):
    client.post(
        "/api/v1/creators/creator-maya-chen/content",
        json={
            "title": "Resettable Demo Upload",
            "content_type": "IMAGE",
            "original_platform": "Local upload",
        },
    )
    client.post("/api/v1/monitoring/scan")
    client.post("/api/v1/incidents/finding-fake-sponsorship/analyse")

    assert len(client.get("/api/v1/creators/creator-maya-chen/content").json()) == 4
    assert client.get("/api/v1/incidents/finding-fake-sponsorship").status_code == 200
    client.post("/api/v1/demo/reset")
    assert len(client.get("/api/v1/creators/creator-maya-chen/content").json()) == 3
    assert client.get("/api/v1/incidents/finding-fake-sponsorship").status_code == 404
