from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def test_wait_time_prediction():
    response = client.get("/predict/wait-time?hospitalId=h1&service=MRI")
    assert response.status_code == 200
    assert response.json()["minutes"] > 0

