import time
import importlib
import pytest

class TestPerformance:
    def test_health_response_time(self):
        app_module = importlib.import_module("app")
        flask_app = getattr(app_module, "app", None)
        if flask_app is None:
            pytest.skip("app.app is not exposed")
        client = flask_app.test_client()

        start = time.perf_counter()
        response = client.get("/api/ai/health")
        elapsed = time.perf_counter() - start

        assert response.status_code == 200
        assert elapsed < 2.0

    def test_repeated_health_requests(self):
        app_module = importlib.import_module("app")
        flask_app = getattr(app_module, "app", None)
        if flask_app is None:
            pytest.skip("app.app is not exposed")
        client = flask_app.test_client()

        start = time.perf_counter()
        for _ in range(10):
            response = client.get("/api/ai/health")
            assert response.status_code == 200
        elapsed = time.perf_counter() - start

        assert elapsed < 5.0
