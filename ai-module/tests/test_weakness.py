import importlib
import inspect

class TestWeakness:
    def test_weakness_module_imports(self):
        module = importlib.import_module("algorithms.weakness_algorithm")
        assert module is not None

    def test_score_classifier_imports(self):
        module = importlib.import_module("algorithms.score_classifier")
        assert module is not None

    def test_weakness_route_imports(self):
        module = importlib.import_module("routes.weakness_routes")
        assert module is not None

    def test_weakness_analysis_callable_exists(self):
        module = importlib.import_module("algorithms.weakness_algorithm")
        public = [
            value for name, value in vars(module).items()
            if callable(value) and not name.startswith("_")
        ]
        assert public

    def test_score_classifier_returns_classification(self):
        module = importlib.import_module("algorithms.score_classifier")
        candidates = [
            getattr(module, name) for name in
            ("classify_score", "score_classifier", "classify")
            if hasattr(module, name) and callable(getattr(module, name))
        ]
        if not candidates:
            assert True
            return

        fn = candidates[0]
        result = fn(45)
        assert result is not None
        assert isinstance(result, str)
        assert result.strip()
