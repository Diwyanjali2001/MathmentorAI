import importlib


class TestQuestionSelection:

    def test_module_imports(self):
        module = importlib.import_module(
            "algorithms.question_selection"
        )

        assert module is not None

    def test_public_callable_exists(self):
        module = importlib.import_module(
            "algorithms.question_selection"
        )

        public_callables = [
            value
            for name, value in vars(module).items()
            if callable(value) and not name.startswith("_")
        ]

        assert public_callables, (
            "question_selection.py should expose "
            "at least one public callable"
        )

    def test_selector_accepts_question_collection(
        self,
        sample_questions
    ):
        module = importlib.import_module(
            "algorithms.question_selection"
        )

        assert hasattr(
            module,
            "select_questions"
        ), "select_questions() was not found"

        result = module.select_questions(
            questions=sample_questions,
            count=2,
            student_grade=9
        )

        assert result is not None
        assert isinstance(result, list)
        assert len(result) <= 2

        for question in result:
            assert question in sample_questions

    def test_grade_filtering(self):
        module = importlib.import_module(
            "algorithms.question_selection"
        )

        questions = [
            {
                "questionId": "g8-q1",
                "grade": 8
            },
            {
                "questionId": "g9-q1",
                "grade": 9
            },
            {
                "questionId": "g10-q1",
                "grade": 10
            },
        ]

        result = module.filter_questions_by_grade(
            questions=questions,
            student_grade=9
        )

        question_ids = [
            question["questionId"]
            for question in result
        ]

        assert "g8-q1" in question_ids
        assert "g9-q1" in question_ids
        assert "g10-q1" not in question_ids

    def test_zero_count_returns_empty_list(self):
        module = importlib.import_module(
            "algorithms.question_selection"
        )

        result = module.select_questions(
            questions=[],
            count=0,
            student_grade=9
        )

        assert result == []