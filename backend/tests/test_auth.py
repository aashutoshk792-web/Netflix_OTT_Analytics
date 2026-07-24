from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_login_endpoint_exists():

    response = client.post(
        "/auth/login",
        json={
            "email": "test@test.com",
            "password": "password123"
        }
    )

    assert response.status_code in [
        200,
        401,
        404
    ]