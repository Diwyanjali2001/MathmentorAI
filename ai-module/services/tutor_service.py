from typing import Any, Dict, Optional

from services.explanation_generator import (
    generate_explanation
)

from services.solution_generator import (
    generate_solution
)

from services.language_service import (
    normalize_language
)

from utils.data_loader import (
    build_learning_context,
    get_subtopic_name
)


class TutorService:
    """
    Main AI Tutor service.

    The Tutor is data-driven.

    Data relationship:

        topic_data
            ↓
        subtopic
            ↓
        lesson
            ↓
        slides.json
            ↓
        question_data

    Supported:
    - Grade 6 to Grade 11
    - English and Sinhala
    - topicId
    - subtopicId
    - lessonId
    - questionId
    """

    # ========================================================
    # BUILD DATA CONTEXT
    # ========================================================

    @staticmethod
    def _build_context(
        grade: Optional[int],
        language: str,
        topic: Optional[str],
        subtopic: Optional[str],
        topic_id: Optional[str],
        subtopic_id: Optional[str],
        lesson_id: Optional[str],
        question_id: Optional[str],
        lesson_content: Optional[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Build the context used by explanation/solution generators.

        If lessonContent is supplied manually, it is preserved.

        Otherwise the actual data/ files are loaded automatically.
        """

        context: Dict[str, Any] = {
            "grade": grade,
            "topic": topic,
            "subtopic": subtopic,
            "topicId": topic_id,
            "subtopicId": subtopic_id,
            "lessonId": lesson_id,
            "questionId": question_id,
            "lessonContent": lesson_content
        }

        if grade is None:
            return context

        # ----------------------------------------------------
        # Actual data layer
        # ----------------------------------------------------

        learning_context = build_learning_context(
            subject="algebra",
            grade=grade,
            language=language,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            lesson_id=lesson_id,
            question_id=question_id
        )

        # ----------------------------------------------------
        # Resolve IDs
        # ----------------------------------------------------

        resolved_topic_id = (
            topic_id
            or learning_context.get(
                "topicId"
            )
        )

        resolved_subtopic_id = (
            subtopic_id
            or learning_context.get(
                "subtopicId"
            )
        )

        resolved_lesson_id = (
            lesson_id
            or learning_context.get(
                "lessonId"
            )
        )

        # ----------------------------------------------------
        # Resolve readable topic
        # ----------------------------------------------------

        topic_data = learning_context.get(
            "topicData",
            {}
        )

        resolved_topic_name = (
            topic
            or topic_data.get(
                "topic"
            )
        )

        # ----------------------------------------------------
        # Resolve readable subtopic
        # ----------------------------------------------------

        subtopic_data = learning_context.get(
            "subtopic"
        )

        resolved_subtopic_name = (
            subtopic
            or (
                subtopic_data.get(
                    "name"
                )
                if isinstance(
                    subtopic_data,
                    dict
                )
                else None
            )
        )

        if (
            not resolved_subtopic_name
            and resolved_subtopic_id
        ):

            resolved_subtopic_name = (
                get_subtopic_name(
                    subject="algebra",
                    grade=grade,
                    subtopic_id=resolved_subtopic_id
                )
            )

        # ----------------------------------------------------
        # Actual lesson loaded from slides.json
        # ----------------------------------------------------

        lesson = learning_context.get(
            "lesson"
        )

        # ----------------------------------------------------
        # Actual question loaded from questions.json
        # ----------------------------------------------------

        question_data = learning_context.get(
            "question"
        )

        context.update({
            "topicId": resolved_topic_id,
            "subtopicId": resolved_subtopic_id,
            "lessonId": resolved_lesson_id,

            "topic": resolved_topic_name,
            "subtopic": resolved_subtopic_name,

            "lessonContent": (
                lesson
                if lesson is not None
                else lesson_content
            ),

            "questionData": question_data,

            "topicData": topic_data,

            "learningContext": learning_context
        })

        return context

    # ========================================================
    # ASK GENERAL MATH QUESTION
    # ========================================================

    @classmethod
    def answer_question(
        cls,
        question: str,
        language: str = "en",
        grade: Optional[int] = None,
        topic: Optional[str] = None,
        subtopic: Optional[str] = None,
        topic_id: Optional[str] = None,
        subtopic_id: Optional[str] = None,
        lesson_id: Optional[str] = None,
        question_id: Optional[str] = None,
        lesson_content: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:

        if (
            not question
            or not question.strip()
        ):
            raise ValueError(
                "Question cannot be empty."
            )

        language = normalize_language(
            language
        )

        context = cls._build_context(
            grade=grade,
            language=language,
            topic=topic,
            subtopic=subtopic,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            lesson_id=lesson_id,
            question_id=question_id,
            lesson_content=lesson_content
        )

        explanation = generate_explanation(
            question=question,
            language=language,
            context=context
        )

        return {
            "type": "QUESTION_ANSWER",
            "language": language,
            "question": question,
            "answer": explanation,
            "grade": grade,

            "topicId":
                context.get(
                    "topicId"
                ),

            "topic":
                context.get(
                    "topic"
                ),

            "subtopicId":
                context.get(
                    "subtopicId"
                ),

            "subtopic":
                context.get(
                    "subtopic"
                ),

            "lessonId":
                context.get(
                    "lessonId"
                ),

            "questionId":
                context.get(
                    "questionId"
                )
        }

    # ========================================================
    # EXPLAIN WRONG ANSWER
    # ========================================================

    @classmethod
    def explain_wrong_answer(
        cls,
        question: str,
        student_answer: str,
        correct_answer: str,
        language: str = "en",
        grade: Optional[int] = None,
        topic: Optional[str] = None,
        subtopic: Optional[str] = None,
        topic_id: Optional[str] = None,
        subtopic_id: Optional[str] = None,
        lesson_id: Optional[str] = None,
        question_id: Optional[str] = None,
        lesson_content: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:

        if (
            not question
            or not question.strip()
        ):
            raise ValueError(
                "Question cannot be empty."
            )

        language = normalize_language(
            language
        )

        context = cls._build_context(
            grade=grade,
            language=language,
            topic=topic,
            subtopic=subtopic,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            lesson_id=lesson_id,
            question_id=question_id,
            lesson_content=lesson_content
        )

        # ----------------------------------------------------
        # Use actual question-data correct answer when
        # request did not provide one.
        # ----------------------------------------------------

        question_data = context.get(
            "questionData"
        )

        resolved_correct_answer = (
            correct_answer
        )

        if (
            not resolved_correct_answer
            and isinstance(
                question_data,
                dict
            )
        ):

            resolved_correct_answer = str(
                question_data.get(
                    "correctAnswer",
                    ""
                )
            )

        if not resolved_correct_answer:
            raise ValueError(
                "Correct answer is required."
            )

        # ----------------------------------------------------
        # Generate explanation
        # ----------------------------------------------------

        solution = generate_solution(
            question=question,
            student_answer=student_answer,
            correct_answer=resolved_correct_answer,
            language=language,
            context=context
        )

        return {
            "type":
                "WRONG_ANSWER_EXPLANATION",

            "language":
                language,

            "question":
                question,

            "studentAnswer":
                student_answer,

            "correctAnswer":
                resolved_correct_answer,

            "explanation":
                solution,

            "grade":
                grade,

            "topicId":
                context.get(
                    "topicId"
                ),

            "topic":
                context.get(
                    "topic"
                ),

            "subtopicId":
                context.get(
                    "subtopicId"
                ),

            "subtopic":
                context.get(
                    "subtopic"
                ),

            "lessonId":
                context.get(
                    "lessonId"
                ),

            "questionId":
                context.get(
                    "questionId"
                )
        }

    # ========================================================
    # STEP-BY-STEP SOLUTION
    # ========================================================

    @classmethod
    def step_by_step_solution(
        cls,
        question: str,
        language: str = "en",
        grade: Optional[int] = None,
        topic: Optional[str] = None,
        subtopic: Optional[str] = None,
        topic_id: Optional[str] = None,
        subtopic_id: Optional[str] = None,
        lesson_id: Optional[str] = None,
        question_id: Optional[str] = None,
        student_answer: Optional[str] = None,
        correct_answer: Optional[str] = None,
        lesson_content: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:

        if (
            not question
            or not question.strip()
        ):
            raise ValueError(
                "Question cannot be empty."
            )

        language = normalize_language(
            language
        )

        context = cls._build_context(
            grade=grade,
            language=language,
            topic=topic,
            subtopic=subtopic,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            lesson_id=lesson_id,
            question_id=question_id,
            lesson_content=lesson_content
        )

        question_data = context.get(
            "questionData"
        )

        resolved_correct_answer = (
            correct_answer
        )

        if (
            not resolved_correct_answer
            and isinstance(
                question_data,
                dict
            )
        ):

            resolved_correct_answer = str(
                question_data.get(
                    "correctAnswer",
                    ""
                )
            )

        solution = generate_solution(
            question=question,
            student_answer=student_answer,
            correct_answer=resolved_correct_answer,
            language=language,
            context=context
        )

        return {
            "type":
                "STEP_BY_STEP",

            "language":
                language,

            "question":
                question,

            "solution":
                solution,

            "grade":
                grade,

            "topicId":
                context.get(
                    "topicId"
                ),

            "topic":
                context.get(
                    "topic"
                ),

            "subtopicId":
                context.get(
                    "subtopicId"
                ),

            "subtopic":
                context.get(
                    "subtopic"
                ),

            "lessonId":
                context.get(
                    "lessonId"
                ),

            "questionId":
                context.get(
                    "questionId"
                )
        }

    # ========================================================
    # ANSWER FROM LESSON
    # ========================================================

    @classmethod
    def answer_from_lesson(
        cls,
        question: str,
        language: str = "en",
        grade: Optional[int] = None,
        topic_id: Optional[str] = None,
        subtopic_id: Optional[str] = None,
        lesson_id: Optional[str] = None,
        question_id: Optional[str] = None,
        lesson_content: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:

        if (
            not question
            or not question.strip()
        ):
            raise ValueError(
                "Question cannot be empty."
            )

        language = normalize_language(
            language
        )

        context = cls._build_context(
            grade=grade,
            language=language,
            topic=None,
            subtopic=None,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            lesson_id=lesson_id,
            question_id=question_id,
            lesson_content=lesson_content
        )

        explanation = generate_explanation(
            question=question,
            language=language,
            context=context
        )

        return {
            "type":
                "LESSON_BASED_ANSWER",

            "language":
                language,

            "question":
                question,

            "answer":
                explanation,

            "grade":
                grade,

            "topicId":
                context.get(
                    "topicId"
                ),

            "topic":
                context.get(
                    "topic"
                ),

            "subtopicId":
                context.get(
                    "subtopicId"
                ),

            "subtopic":
                context.get(
                    "subtopic"
                ),

            "lessonId":
                context.get(
                    "lessonId"
                ),

            "questionId":
                context.get(
                    "questionId"
                )
        }

    # ========================================================
    # MAIN RESPONSE
    # ========================================================

    @classmethod
    def generate_response(
        cls,
        question: str,
        language: str = "en",
        grade: Optional[int] = None,
        topic: Optional[str] = None,
        subtopic: Optional[str] = None,
        topic_id: Optional[str] = None,
        subtopic_id: Optional[str] = None,
        lesson_id: Optional[str] = None,
        question_id: Optional[str] = None,
        student_answer: Optional[str] = None,
        correct_answer: Optional[str] = None,
        lesson_content: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:

        if (
            student_answer is not None
            and correct_answer is not None
        ):
            return cls.explain_wrong_answer(
                question=question,
                student_answer=student_answer,
                correct_answer=correct_answer,
                language=language,
                grade=grade,
                topic=topic,
                subtopic=subtopic,
                topic_id=topic_id,
                subtopic_id=subtopic_id,
                lesson_id=lesson_id,
                question_id=question_id,
                lesson_content=lesson_content
            )

        return cls.answer_question(
            question=question,
            language=language,
            grade=grade,
            topic=topic,
            subtopic=subtopic,
            topic_id=topic_id,
            subtopic_id=subtopic_id,
            lesson_id=lesson_id,
            question_id=question_id,
            lesson_content=lesson_content
        )

    # ========================================================
    # LESSON NORMALIZER
    # ========================================================

    @staticmethod
    def build_lesson_context(
        lesson: Dict[str, Any]
    ) -> Dict[str, Any]:

        return {
            "lessonId":
                lesson.get(
                    "lesson_id",
                    lesson.get(
                        "lessonId"
                    )
                ),

            "grade":
                lesson.get(
                    "grade"
                ),

            "subject":
                lesson.get(
                    "subject",
                    "Mathematics"
                ),

            "topic":
                lesson.get(
                    "topic"
                ),

            "lessonTitle":
                lesson.get(
                    "lesson_title",
                    lesson.get(
                        "lessonTitle"
                    )
                ),

            "language":
                lesson.get(
                    "language",
                    "en"
                ),

            "slides":
                lesson.get(
                    "slides",
                    []
                ),

            "subtopics":
                lesson.get(
                    "subtopics",
                    []
                )
        }


# ============================================================
# SERVICE INSTANCE
# ============================================================

tutor_service = TutorService()