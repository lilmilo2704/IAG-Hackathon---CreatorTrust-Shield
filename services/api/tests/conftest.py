import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.services.demo_state import state


@pytest.fixture(autouse=True)
def reset_demo_state() -> None:
    state.reset()


@pytest.fixture
def client() -> TestClient:
    return TestClient(app)
