import pytest
from fastapi.testclient import TestClient
from sqlmodel import Session, SQLModel, create_engine
from sqlmodel.pool import StaticPool

from app.database import get_session
from app.main import app


@pytest.fixture
def client():
    # Fresh in-memory database for every test
    engine = create_engine(
        "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
    SQLModel.metadata.create_all(engine)

    def override():
        with Session(engine) as s:
            yield s

    app.dependency_overrides[get_session] = override
    yield TestClient(app)
    app.dependency_overrides.clear()


def test_create_and_get(client):
    r = client.post("/tasks", json={"title": "Write README", "priority": "high"})
    assert r.status_code == 201
    task = r.json()
    assert task["title"] == "Write README"
    assert task["done"] is False

    r = client.get(f"/tasks/{task['id']}")
    assert r.status_code == 200
    assert r.json()["priority"] == "high"


def test_validation(client):
    assert client.post("/tasks", json={"title": ""}).status_code == 422
    assert client.post("/tasks", json={"title": "x", "priority": "urgent"}).status_code == 422


def test_update_partial(client):
    task = client.post("/tasks", json={"title": "A", "description": "keep me"}).json()
    r = client.patch(f"/tasks/{task['id']}", json={"done": True})
    assert r.status_code == 200
    assert r.json()["done"] is True
    assert r.json()["description"] == "keep me"


def test_filters(client):
    client.post("/tasks", json={"title": "Buy milk", "priority": "low"})
    t = client.post("/tasks", json={"title": "Deploy app", "priority": "high"}).json()
    client.patch(f"/tasks/{t['id']}", json={"done": True})

    assert [x["title"] for x in client.get("/tasks?done=true").json()] == ["Deploy app"]
    assert [x["title"] for x in client.get("/tasks?priority=low").json()] == ["Buy milk"]
    assert [x["title"] for x in client.get("/tasks?q=milk").json()] == ["Buy milk"]


def test_delete_and_404(client):
    task = client.post("/tasks", json={"title": "temp"}).json()
    assert client.delete(f"/tasks/{task['id']}").status_code == 204
    assert client.get(f"/tasks/{task['id']}").status_code == 404
    assert client.delete(f"/tasks/{task['id']}").status_code == 404
