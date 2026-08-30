import importlib


class TestQuiz:

    def test_quiz_routes_import(self):
        module = importlib.import_module(
            "routes.quiz_routes"
        )

        assert module is not None

    def test_quiz_analyzer_import(self):
        module = importlib.import_module(
            "services.quiz_analyzer"
        )

        assert module is not None

    def test_quiz_route_blueprint_exists(self):
        module = importlib.import_module(
            "routes.quiz_routes"
        )

        blueprint_found = any(
            name.endswith("_bp")
            or name.endswith("_blueprint")
            for name in vars(module)
        )

        assert blueprint_found, (
            "quiz_routes.py should expose "
            "a Flask Blueprint"
        )

    def test_quiz_analyzer_has_public_callable(self):
        module = importlib.import_module(
            "services.quiz_analyzer"
        )

        public_callables = [
            value
            for name, value in vars(module).items()
            if callable(value)
            and not name.startswith("_")
        ]

        assert public_callables