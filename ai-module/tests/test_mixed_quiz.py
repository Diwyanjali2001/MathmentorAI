import importlib
from pathlib import Path

class TestMixedQuiz:
    def test_route_module_imports(self):
        module = importlib.import_module("routes.mixed_quiz_routes")
        assert module is not None

    def test_question_data_exists(self):
        data_dir = Path("data/question_data")
        assert data_dir.exists(), "data/question_data directory is missing"

    def test_algebra_grade_data_exists(self):
        grade_dir = Path("data/question_data/algebra/grade_9")
        assert grade_dir.exists(), "Grade 9 algebra question data is missing"

    def test_mixed_quiz_route_exposes_blueprint(self):
        module = importlib.import_module("routes.mixed_quiz_routes")
        assert any(
            name.endswith("_bp") or name.endswith("_blueprint")
            for name in vars(module)
        ), "mixed_quiz_routes.py should expose a Flask Blueprint"
