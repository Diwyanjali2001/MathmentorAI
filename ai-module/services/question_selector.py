from typing import Any, Dict, List, Optional

from algorithms.question_selection import (
    filter_questions_by_grade,
    filter_questions_by_topic,
    filter_questions_by_difficulty,
    select_questions
)


class QuestionSelector:
    """
    Service layer for selecting questions.

    Responsible for:
    - Grade-based question access
    - Topic filtering
    - Subtopic filtering
    - Difficulty filtering
    - Weak-topic prioritization
    - Normal quiz question selection
    - Practice question selection
    """

    # ========================================================
    # GET ELIGIBLE QUESTIONS BY GRADE
    # ========================================================

    @staticmethod
    def get_eligible_questions(
        questions: List[Dict[str, Any]],
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Return questions belonging to the student's
        current grade or any lower grade.

        Future-grade questions are never returned.
        """

        return filter_questions_by_grade(
            questions=questions,
            student_grade=student_grade
        )

    # ========================================================
    # FILTER BY TOPIC
    # ========================================================

    @staticmethod
    def get_topic_questions(
        questions: List[Dict[str, Any]],
        topic_id: int,
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Return questions for a topic while respecting
        the student's grade restriction.
        """

        eligible_questions = (
            filter_questions_by_grade(
                questions,
                student_grade
            )
        )

        return filter_questions_by_topic(
            questions=eligible_questions,
            topic_id=topic_id
        )

    # ========================================================
    # FILTER BY SUBTOPIC
    # ========================================================

    @staticmethod
    def get_subtopic_questions(
        questions: List[Dict[str, Any]],
        topic_id: int,
        subtopic_id: int,
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Return questions for a specific subtopic.
        """

        eligible_questions = (
            filter_questions_by_grade(
                questions,
                student_grade
            )
        )

        return filter_questions_by_topic(
            questions=eligible_questions,
            topic_id=topic_id,
            subtopic_id=subtopic_id
        )

    # ========================================================
    # FILTER BY DIFFICULTY
    # ========================================================

    @staticmethod
    def get_questions_by_difficulty(
        questions: List[Dict[str, Any]],
        student_grade: int,
        difficulty: str
    ) -> List[Dict[str, Any]]:
        """
        Return questions of the requested difficulty
        from current or lower grades only.
        """

        eligible_questions = (
            filter_questions_by_grade(
                questions,
                student_grade
            )
        )

        return filter_questions_by_difficulty(
            questions=eligible_questions,
            difficulty=difficulty
        )

    # ========================================================
    # SELECT NORMAL QUIZ QUESTIONS
    # ========================================================

    @staticmethod
    def select_for_quiz(
        questions: List[Dict[str, Any]],
        student_grade: int,
        count: int,
        topic_id: Optional[int] = None,
        subtopic_id: Optional[int] = None,
        difficulty: Optional[str] = None,
        weak_topic_ids: Optional[List[int]] = None
    ) -> List[Dict[str, Any]]:
        """
        Select questions for a normal quiz.

        Selection respects:
        - student grade
        - topic
        - subtopic
        - difficulty
        - weak topics
        """

        return select_questions(
            questions=questions,
            count=count,
            student_grade=student_grade,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            difficulty=difficulty,
            weak_topic_ids=weak_topic_ids
        )

    # ========================================================
    # SELECT PRACTICE QUESTIONS
    # ========================================================

    @classmethod
    def select_for_practice(
        cls,
        questions: List[Dict[str, Any]],
        student_grade: int,
        count: int = 5,
        topic_id: Optional[int] = None,
        subtopic_id: Optional[int] = None,
        weak_topic_ids: Optional[List[int]] = None
    ) -> List[Dict[str, Any]]:
        """
        Select practice questions.

        Practice questions prioritize weak areas.
        """

        return cls.select_for_quiz(
            questions=questions,
            student_grade=student_grade,
            count=count,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            weak_topic_ids=weak_topic_ids
        )

    # ========================================================
    # SELECT QUESTIONS FOR WEAK TOPIC
    # ========================================================

    @classmethod
    def select_for_weak_topic(
        cls,
        questions: List[Dict[str, Any]],
        student_grade: int,
        weak_topic_id: int,
        count: int = 5,
        difficulty: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        """
        Select questions specifically for a weak topic.
        """

        return cls.select_for_quiz(
            questions=questions,
            student_grade=student_grade,
            count=count,
            topic_id=weak_topic_id,
            difficulty=difficulty,
            weak_topic_ids=[
                weak_topic_id
            ]
        )

    # ========================================================
    # GET QUESTIONS FOR REVISION
    # ========================================================

    @staticmethod
    def get_revision_questions(
        questions: List[Dict[str, Any]],
        student_grade: int,
        revision_grade: int,
        count: int = 5,
        topic_id: Optional[int] = None,
        subtopic_id: Optional[int] = None
    ) -> List[Dict[str, Any]]:
        """
        Return questions from a lower grade for revision.

        Example:
        Grade 10 student -> Grade 8 revision ✅
        Grade 10 student -> Grade 11 revision ❌
        """

        # ----------------------------------------------------
        # Future grade is never allowed
        # ----------------------------------------------------

        if revision_grade > student_grade:

            raise ValueError(
                f"Grade {revision_grade} revision is not "
                f"available to a Grade {student_grade} student."
            )

        # ----------------------------------------------------
        # First enforce overall student access
        # ----------------------------------------------------

        eligible_questions = (
            filter_questions_by_grade(
                questions,
                student_grade
            )
        )

        # ----------------------------------------------------
        # Then restrict exactly to requested
        # revision grade
        # ----------------------------------------------------

        revision_questions = [
            question
            for question in eligible_questions
            if int(
                question.get(
                    "grade",
                    0
                )
            ) == revision_grade
        ]

        # ----------------------------------------------------
        # Topic/subtopic filter
        # ----------------------------------------------------

        revision_questions = (
            filter_questions_by_topic(
                questions=revision_questions,
                topic_id=topic_id,
                subtopic_id=subtopic_id
            )
        )

        # ----------------------------------------------------
        # Random selection
        # ----------------------------------------------------

        return revision_questions[
            :count
        ]

    # ========================================================
    # GET AVAILABLE QUESTION COUNT
    # ========================================================

    @staticmethod
    def count_available_questions(
        questions: List[Dict[str, Any]],
        student_grade: int,
        topic_id: Optional[int] = None,
        subtopic_id: Optional[int] = None,
        difficulty: Optional[str] = None
    ) -> int:
        """
        Return the number of questions currently
        available to the student.
        """

        eligible = (
            filter_questions_by_grade(
                questions,
                student_grade
            )
        )

        eligible = filter_questions_by_topic(
            questions=eligible,
            topic_id=topic_id,
            subtopic_id=subtopic_id
        )

        eligible = filter_questions_by_difficulty(
            questions=eligible,
            difficulty=difficulty
        )

        return len(eligible)


# ============================================================
# SERVICE INSTANCE
# ============================================================

question_selector = QuestionSelector()