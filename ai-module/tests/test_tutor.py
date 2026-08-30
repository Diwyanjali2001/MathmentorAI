import importlib

class TestTutor:
    def test_tutor_route_imports(self):
        module = importlib.import_module("routes.tutor_routes")
        assert module is not None

    def test_tutor_service_imports(self):
        module = importlib.import_module("services.tutor_service")
        assert module is not None

    def test_solution_generator_imports(self):
        module = importlib.import_module("services.solution_generator")
        assert module is not None
        assert hasattr(module, "generate_solution")

    def test_explanation_generator_imports(self):
        module = importlib.import_module("services.explanation_generator")
        assert module is not None

    def test_tutor_blueprint_exists(self):
        module = importlib.import_module("routes.tutor_routes")
        assert any(
            name.endswith("_bp") or name.endswith("_blueprint")
            for name in vars(module)
        ), "tutor_routes.py should expose a Flask Blueprint"
