import random

from typing import Any, Dict, List, Optional

from algorithms.question_selection import (
    select_mixed_questions
)

from config.settings import settings


class MixedQuizGenerator:
    """
    Generate adaptive mixed mathematics quizzes.

    Rules:
    - Student can access current grade and lower grades only.
    - Future-grade questions are never selected.
    - Weak topics receive higher priority.
    - Question count is configurable.
    - Duplicate questions are avoided.
    - English and Sinhala question datasets are supported.
    """

    # ========================================================
    # VALIDATE QUESTION COUNT
    # ========================================================

    @staticmethod
    def validate_question_count(
        question_count: int
    ) -> int:

        try:
            question_count = int(
                question_count
            )

        except (TypeError, ValueError) as exc:
            raise ValueError(
                "Question count must be a valid integer."
            ) from exc

        if question_count <= 0:
            raise ValueError(
                "Question count must be greater than 0."
            )

        if question_count > settings.MIXED_QUIZ_MAX_COUNT:
            raise ValueError(
                "Question count cannot exceed "
                f"{settings.MIXED_QUIZ_MAX_COUNT}."
            )

        return question_count

    # ========================================================
    # NORMALIZE LANGUAGE
    # ========================================================

    @staticmethod
    def normalize_language(
        language: Optional[str]
    ) -> str:

        if not language:
            return "en"

        value = str(
            language
        ).strip().lower()

        if value in (
            "si",
            "sin",
            "sinhala"
        ):
            return "si"

        return "en"

    # ========================================================
    # FILTER ELIGIBLE QUESTIONS
    # ========================================================

    @staticmethod
    def get_eligible_questions(
        questions: List[Dict[str, Any]],
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Only current-grade and lower-grade questions are eligible.
        """

        eligible = []

        for question in questions:

            if not isinstance(
                question,
                dict
            ):
                continue

            try:
                question_grade = int(
                    question.get(
                        "grade",
                        0
                    )
                )

            except (TypeError, ValueError):
                continue

            if question_grade <= student_grade:
                eligible.append(
                    question
                )

        return eligible

    # ========================================================
    # PRIORITIZE WEAK TOPICS
    # ========================================================

    @staticmethod
    def prioritize_weak_topics(
        questions: List[Dict[str, Any]],
        weak_topic_ids: Optional[List[Any]]
    ) -> List[Dict[str, Any]]:
        """
        Put weak-topic questions first.

        IDs are compared as strings so values such as numeric
        and string identifiers can be handled consistently.
        """

        if not weak_topic_ids:

            shuffled = list(
                questions
            )

            random.shuffle(
                shuffled
            )

            return shuffled

        weak_ids = {
            str(topic_id).strip().lower()
            for topic_id in weak_topic_ids
            if topic_id is not None
        }

        weak_questions = []
        other_questions = []

        for question in questions:

            topic_id = str(
                question.get(
                    "topicId",
                    ""
                )
            ).strip().lower()

            if topic_id in weak_ids:
                weak_questions.append(
                    question
                )
            else:
                other_questions.append(
                    question
                )

        random.shuffle(
            weak_questions
        )

        random.shuffle(
            other_questions
        )

        return (
            weak_questions
            + other_questions
        )

    # ========================================================
    # REMOVE DUPLICATES
    # ========================================================

    @staticmethod
    def remove_duplicate_questions(
        questions: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Remove duplicate question IDs while preserving questions
        without an ID.
        """

        unique_questions = []
        seen_ids = set()

        for question in questions:

            if not isinstance(
                question,
                dict
            ):
                continue

            question_id = question.get(
                "questionId"
            )

            if question_id is not None:

                normalized_id = str(
                    question_id
                ).strip().lower()

                if normalized_id in seen_ids:
                    continue

                seen_ids.add(
                    normalized_id
                )

            unique_questions.append(
                question
            )

        return unique_questions

    # ========================================================
    # VALIDATE QUESTION COLLECTION
    # ========================================================

    @staticmethod
    def validate_questions(
        questions: Any
    ) -> List[Dict[str, Any]]:

        if questions is None:
            return []

        if not isinstance(
            questions,
            list
        ):
            raise ValueError(
                "questions must be a list."
            )

        return [
            question
            for question in questions
            if isinstance(
                question,
                dict
            )
        ]

    # ========================================================
    # FILL REMAINING QUESTIONS
    # ========================================================

    @classmethod
    def _fill_remaining_questions(
        cls,
        selected_questions: List[Dict[str, Any]],
        available_questions: List[Dict[str, Any]],
        required_count: int
    ) -> List[Dict[str, Any]]:
        """
        Fill a short selection from the remaining unique questions.
        """

        if len(selected_questions) >= required_count:
            return selected_questions

        selected_ids = {
            str(
                question.get(
                    "questionId"
                )
            ).strip().lower()
            for question in selected_questions
            if question.get(
                "questionId"
            ) is not None
        }

        remaining_questions = []

        for question in available_questions:

            question_id = question.get(
                "questionId"
            )

            if question_id is not None:

                normalized_id = str(
                    question_id
                ).strip().lower()

                if normalized_id in selected_ids:
                    continue

            remaining_questions.append(
                question
            )

        random.shuffle(
            remaining_questions
        )

        required = (
            required_count
            - len(selected_questions)
        )

        selected_questions.extend(
            remaining_questions[
                :required
            ]
        )

        return selected_questions

    # ========================================================
    # NORMALIZE QUESTION
    # ========================================================

    @staticmethod
    def _normalize_question(
        question: Dict[str, Any],
        language: str
    ) -> Dict[str, Any]:
        """
        Preserve the complete original question object.
        """

        normalized = dict(
            question
        )

        if not normalized.get(
            "language"
        ):
            normalized["language"] = language

        return normalized

    # ========================================================
    # GENERATE MIXED QUIZ
    # ========================================================

    @classmethod
    def generate(
        cls,
        questions: List[Dict[str, Any]],
        student_grade: int,
        question_count: Optional[int] = None,
        weak_topic_ids: Optional[List[Any]] = None,
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Generate a mixed quiz using the supplied question collection.

        The collection may contain current-grade and lower-grade
        questions. Future-grade questions are never selected.
        """

        # ----------------------------------------------------
        # Validate count
        # ----------------------------------------------------

        if question_count is None:

            question_count = (
                settings.MIXED_QUIZ_DEFAULT_COUNT
            )

        question_count = (
            cls.validate_question_count(
                question_count
            )
        )

        # ----------------------------------------------------
        # Normalize language
        # ----------------------------------------------------

        language = cls.normalize_language(
            language
        )

        # ----------------------------------------------------
        # Validate question collection
        # ----------------------------------------------------

        questions = cls.validate_questions(
            questions
        )

        if not questions:
            raise ValueError(
                "No questions are available."
            )

        # ----------------------------------------------------
        # Preserve full question objects
        # ----------------------------------------------------

        normalized_questions = [
            cls._normalize_question(
                question,
                language
            )
            for question in questions
        ]

        # ----------------------------------------------------
        # Grade restriction
        # ----------------------------------------------------

        eligible_questions = (
            cls.get_eligible_questions(
                normalized_questions,
                student_grade
            )
        )

        if not eligible_questions:
            raise ValueError(
                "No eligible questions are available "
                "for this student grade."
            )

        # ----------------------------------------------------
        # Remove duplicates
        # ----------------------------------------------------

        unique_questions = (
            cls.remove_duplicate_questions(
                eligible_questions
            )
        )

        if not unique_questions:
            raise ValueError(
                "No unique questions are available "
                "for this student grade."
            )

        # ----------------------------------------------------
        # Weak topic prioritization
        # ----------------------------------------------------

        prioritized_questions = (
            cls.prioritize_weak_topics(
                unique_questions,
                weak_topic_ids
            )
        )

        # ----------------------------------------------------
        # Selection algorithm
        # ----------------------------------------------------

        selected_questions = (
            select_mixed_questions(
                questions=prioritized_questions,
                count=question_count,
                student_grade=student_grade,
                weak_topic_ids=weak_topic_ids
            )
        )

        # ----------------------------------------------------
        # Safety validation
        # ----------------------------------------------------

        selected_questions = (
            cls.validate_questions(
                selected_questions
            )
        )

        selected_questions = (
            cls.remove_duplicate_questions(
                selected_questions
            )
        )

        # ----------------------------------------------------
        # Fill selection if algorithm returns fewer
        # ----------------------------------------------------

        if len(selected_questions) < question_count:

            selected_questions = (
                cls._fill_remaining_questions(
                    selected_questions=selected_questions,
                    available_questions=prioritized_questions,
                    required_count=question_count
                )
            )

        # ----------------------------------------------------
        # Never exceed requested count
        # ----------------------------------------------------

        selected_questions = (
            selected_questions[
                :question_count
            ]
        )

        # ----------------------------------------------------
        # Final random ordering
        # ----------------------------------------------------

        random.shuffle(
            selected_questions
        )

        # ----------------------------------------------------
        # Build final response
        # ----------------------------------------------------

        return {
            "title":
                "Mixed Mathematics Quiz",

            "quizType":
                "MIXED",

            "grade":
                student_grade,

            "language":
                language,

            "questionCount":
                len(selected_questions),

            "questions":
                selected_questions
        }

    # ========================================================
    # GENERATE DEFAULT QUIZ
    # ========================================================

    @classmethod
    def generate_default(
        cls,
        questions: List[Dict[str, Any]],
        student_grade: int,
        weak_topic_ids: Optional[List[Any]] = None,
        language: str = "en"
    ) -> Dict[str, Any]:

        return cls.generate(
            questions=questions,
            student_grade=student_grade,
            question_count=(
                settings.MIXED_QUIZ_DEFAULT_COUNT
            ),
            weak_topic_ids=weak_topic_ids,
            language=language
        )


# ============================================================
# SERVICE INSTANCE
# ============================================================

mixed_quiz_generator = MixedQuizGenerator()
