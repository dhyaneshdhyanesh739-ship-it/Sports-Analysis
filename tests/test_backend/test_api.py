import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

@pytest.fixture
def client():
    with TestClient(app) as c:
        yield c

def test_root_endpoint(client):
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert "docs_url" in data
    assert data["docs_url"] == "/docs"

def test_health_endpoint(client):
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "online"
    assert "Kho-Kho" in data["supported_sports"]

def test_teams_crud(client):
    # 1. Create Team
    payload = {
        "name": "Pune Test Warriors",
        "sport": "Kho-Kho",
        "coach_name": "Coach Sharma"
    }
    create_res = client.post("/api/teams", json=payload)
    assert create_res.status_code == 201
    created_team = create_res.json()
    team_id = created_team["id"]
    assert created_team["name"] == payload["name"]

    # 2. Get Team
    get_res = client.get(f"/api/teams/{team_id}")
    assert get_res.status_code == 200
    assert get_res.json()["name"] == payload["name"]

    # 3. List Teams
    list_res = client.get("/api/teams?sport=Kho-Kho")
    assert list_res.status_code == 200
    assert any(t["id"] == team_id for t in list_res.json())

def test_matches_and_analytics(client):
    # 1. Create Match
    match_payload = {
        "name": "State Final Test Match",
        "sport": "Kho-Kho",
        "location": "Arena 1"
    }
    res_match = client.post("/api/matches", json=match_payload)
    assert res_match.status_code == 201
    match_data = res_match.json()
    match_id = match_data["id"]

    # 2. Query Match Analytics
    res_analytics = client.get(f"/api/analytics/match/{match_id}")
    assert res_analytics.status_code == 200
    analytics_data = res_analytics.json()
    assert analytics_data["match_id"] == match_id
    assert analytics_data["sport"] == "Kho-Kho"

    # 3. Query Heatmap
    res_heatmap = client.get(f"/api/analytics/heatmap/{match_id}")
    assert res_heatmap.status_code == 200
    heatmap_data = res_heatmap.json()
    assert heatmap_data["match_id"] == match_id
    assert len(heatmap_data["grid_data"]) == 30
