from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_kpis():

    response = client.get(
        "/analytics/kpis"
    )

    assert response.status_code == 200


def test_dashboard_summary():

    response = client.get(
        "/analytics/dashboard-summary"
    )

    assert response.status_code == 200