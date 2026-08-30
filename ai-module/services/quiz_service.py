from typing import Any, Dict, List, Optional

from services.question_selector import QuestionSelector
from services.mixed_quiz_generator import MixedQuizGenerator
from services.quiz_analyzer import QuizAnalyzer


class QuizService:
    """
    Main service layer for quiz-related operations.

    Responsibilities:
    - Generate normal quizzes
    - Generate practice quizzes
    - Generate weak-topic quizzes
    - Generate mixed/adaptive quizzes
    - Validate quiz submissions
    - Analyze submitted quiz answers
    - Return a complete quiz result
    """

    # ========================================================
    # NORMAL QUIZ
    # ========================================================

    @staticmethod
    def generate_quiz(
        questions: List[Dict[str, Any]],
        student_grade: int,
        question_count: int = 10,
        topic_id: Optional[Any] = None,
        subtopic_id: Optional[Any] = None,
        difficulty: Optional[str] = None,
        weak_topic_ids: Optional[List[Any]] = None,
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Generate a normal quiz.

        Rules:
        - Current grade and lower grades are allowed.
        - Future grades are excluded.
        - Topic/subtopic filters are optional.
        - Difficulty filter is optional.
        - Weak topics can be prioritised.
        """

        selected_questions = (
            QuestionSelector.select_for_quiz(
                questions=questions,
                student_grade=student_grade,
                count=question_count,
                topic_id=topic_id,
                subtopic_id=subtopic_id,
                difficulty=difficulty,
                weak_topic_ids=weak_topic_ids
            )
        )

        return {
            "quizType": "NORMAL",
            "grade": student_grade,
            "language": language,
            "questionCount": len(selected_questions),
            "questions": selected_questions
        }

    # ========================================================
    # PRACTICE QUIZ
    # ========================================================

    @staticmethod
    def generate_practice_quiz(
        questions: List[Dict[str, Any]],
        student_grade: int,
        question_count: int = 5,
        topic_id: Optional[Any] = None,
        subtopic_id: Optional[Any] = None,
        weak_topic_ids: Optional[List[Any]] = None,
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Generate practice questions.

        Weak topics receive priority when supplied.
        """

        selected_questions = (
            QuestionSelector.select_for_practice(
                questions=questions,
                student_grade=student_grade,
                count=question_count,
                topic_id=topic_id,
                subtopic_id=subtopic_id,
                weak_topic_ids=weak_topic_ids
            )
        )

        return {
            "quizType": "PRACTICE",
            "grade": student_grade,
            "language": language,
            "questionCount": len(selected_questions),
            "questions": selected_questions
        }

    # ========================================================
    # WEAK TOPIC QUIZ
    # ========================================================

    @staticmethod
    def generate_weak_topic_quiz(
        questions: List[Dict[str, Any]],
        student_grade: int,
        weak_topic_id: Any,
        question_count: int = 5,
        difficulty: Optional[str] = None,
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Generate a quiz focused on one weak topic.
        """

        selected_questions = (
            QuestionSelector.select_for_weak_topic(
                questions=questions,
                student_grade=student_grade,
                weak_topic_id=weak_topic_id,
                count=question_count,
                difficulty=difficulty
            )
        )

        return {
            "quizType": "WEAK_TOPIC",
            "grade": student_grade,
            "language": language,
            "weakTopicId": weak_topic_id,
            "questionCount": len(selected_questions),
            "questions": selected_questions
        }

    # ========================================================
    # MIXED QUIZ
    # ========================================================

    @staticmethod
    def generate_mixed_quiz(
        questions: List[Dict[str, Any]],
        student_grade: int,
        question_count: Optional[int] = None,
        weak_topic_ids: Optional[List[Any]] = None,
        language: str = "en"
    ) -> Dict[str, Any]:
        """
        Generate an adaptive mixed quiz.

        Current grade + lower grades only.
        Weak topics are prioritised.
        """

        return MixedQuizGenerator.generate(
            questions=questions,
            student_grade=student_grade,
            question_count=question_count,
            weak_topic_ids=weak_topic_ids,
            language=language
        )

    # ========================================================
    # ELIGIBLE QUESTIONS
    # ========================================================

    @staticmethod
    def get_eligible_questions(
        questions: List[Dict[str, Any]],
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Return questions from current grade and
        all lower grades.
        """

        return QuestionSelector.get_eligible_questions(
            questions=questions,
            student_grade=student_grade
        )

    # ========================================================
    # TOPIC QUESTIONS
    # ========================================================

    @staticmethod
    def get_topic_questions(
        questions: List[Dict[str, Any]],
        topic_id: Any,
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Return eligible questions belonging to a topic.
        """

        return QuestionSelector.get_topic_questions(
            questions=questions,
            topic_id=topic_id,
            student_grade=student_grade
        )

    # ========================================================
    # SUBTOPIC QUESTIONS
    # ========================================================

    @staticmethod
    def get_subtopic_questions(
        questions: List[Dict[str, Any]],
        topic_id: Any,
        subtopic_id: Any,
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Return eligible questions for a specific subtopic.
        """

        return QuestionSelector.get_subtopic_questions(
            questions=questions,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            student_grade=student_grade
        )

    # ========================================================
    # VALIDATE SUBMISSION
    # ========================================================

    @staticmethod
    def validate_submission(
        answers: List[Dict[str, Any]]
    ) -> None:
        """
        Validate submitted answer payload.

        Expected:

        [
            {
                "questionId": "...",
                "selectedAnswer": "A",
                "correctAnswer": "B"
            }
        ]
        """

        if not isinstance(answers, list):
            raise ValueError(
                "Answers must be provided as a list."
            )

        for index, answer in enumerate(answers):

            if not isinstance(answer, dict):
                raise ValueError(
                    f"Answer at index {index} must be an object."
                )

            if "questionId" not in answer:
                raise ValueError(
                    f"Missing questionId at index {index}."
                )

            if "selectedAnswer" not in answer:
                raise ValueError(
                    f"Missing selectedAnswer at index {index}."
                )

            if "correctAnswer" not in answer:
                raise ValueError(
                    f"Missing correctAnswer at index {index}."
                )

    # ========================================================
    # ANALYZE ANSWERS
    # ========================================================

    @classmethod
    def analyze_answers(
        cls,
        answers: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Analyze submitted answers and calculate score.
        """

        cls.validate_submission(
            answers
        )

        return QuizAnalyzer.analyze_answers(
            answers
        )

    # ========================================================
    # ANALYZE COMPLETE QUIZ
    # ========================================================

    @classmethod
    def analyze_quiz(
        cls,
        quiz_id: Optional[int],
        user_id: int,
        answers: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Analyze a complete submitted quiz.
        """

        cls.validate_submission(
            answers
        )

        return QuizAnalyzer.analyze_quiz(
            quiz_id=quiz_id,
            user_id=user_id,
            answers=answers
        )

    # ========================================================
    # SCORE ONLY
    # ========================================================

    @staticmethod
    def calculate_score(
        correct_answers: int,
        total_questions: int
    ) -> float:
        """
        Calculate quiz percentage.
        """

        return QuizAnalyzer.calculate_score(
            correct_answers=correct_answers,
            total_questions=total_questions
        )


# ============================================================
# SERVICE INSTANCE
# ============================================================

quiz_service = QuizService()