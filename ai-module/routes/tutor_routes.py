from flask import Blueprint, jsonify, request

from services.tutor_service import (
    tutor_service
)

from services.language_service import (
    normalize_language,
    get_available_languages
)

from utils.validators import (
    validate_grade
)


# ============================================================
# BLUEPRINT
# ============================================================

tutor_bp = Blueprint(
    "tutor",
    __name__
)


# ============================================================
# SMALL HELPERS
# ============================================================

def _normalize_optional_string(
    value
):
    """
    Return a cleaned optional string.

    None remains None.
    Empty strings become None.
    """

    if value is None:
        return None

    value = str(
        value
    ).strip()

    return value if value else None


def _add_resolved_context(
    result,
    context
):
    """
    Add the locally resolved topic/subtopic/lesson/question IDs
    to the API response.

    TutorService is the source of truth for these values.
    """

    result["topicId"] = context.get(
        "topicId"
    )

    result["topic"] = context.get(
        "topic"
    )

    result["subtopicId"] = context.get(
        "subtopicId"
    )

    result["subtopic"] = context.get(
        "subtopic"
    )

    result["lessonId"] = context.get(
        "lessonId"
    )

    result["questionId"] = context.get(
        "questionId"
    )

    return result


# ============================================================
# ASK AI TUTOR
# ============================================================

@tutor_bp.post("/ask")
def ask_tutor():

    data = request.get_json(
        silent=True
    ) or {}

    try:

        # ----------------------------------------------------
        # Question
        # ----------------------------------------------------

        question = str(
            data.get(
                "question",
                ""
            )
        ).strip()

        if not question:

            raise ValueError(
                "Question cannot be empty."
            )

        # ----------------------------------------------------
        # Language
        # ----------------------------------------------------

        language = normalize_language(
            data.get(
                "language",
                "en"
            )
        )

        # ----------------------------------------------------
        # Grade
        # ----------------------------------------------------

        grade = data.get(
            "grade"
        )

        if grade is not None:

            grade = validate_grade(
                grade
            )

        # ----------------------------------------------------
        # Optional IDs / names
        # ----------------------------------------------------

        topic_id = _normalize_optional_string(
            data.get(
                "topicId"
            )
        )

        subtopic_id = _normalize_optional_string(
            data.get(
                "subtopicId"
            )
        )

        lesson_id = _normalize_optional_string(
            data.get(
                "lessonId"
            )
        )

        question_id = _normalize_optional_string(
            data.get(
                "questionId"
            )
        )

        # ----------------------------------------------------
        # Optional lesson content
        # ----------------------------------------------------

        lesson_content = data.get(
            "lessonContent"
        )

        # ----------------------------------------------------
        # TutorService builds the actual local context:
        #
        # topic_data
        #     ↓
        # subtopic
        #     ↓
        # lesson
        #     ↓
        # slides.json
        #     ↓
        # questions.json
        # ----------------------------------------------------

        result = (
            tutor_service.answer_question(
                question=question,
                language=language,
                grade=grade,
                topic=data.get(
                    "topic"
                ),
                subtopic=data.get(
                    "subtopic"
                ),
                topic_id=topic_id,
                subtopic_id=subtopic_id,
                lesson_id=lesson_id,
                question_id=question_id,
                lesson_content=lesson_content
            )
        )

        # ----------------------------------------------------
        # Resolve response context.
        #
        # TutorService internally rebuilds the same context,
        # so the easiest safe approach is to preserve the
        # explicitly supplied values when the service already
        # returned them.
        # ----------------------------------------------------

        result.setdefault(
            "topicId",
            topic_id
        )

        result.setdefault(
            "subtopicId",
            subtopic_id
        )

        result.setdefault(
            "lessonId",
            lesson_id
        )

        result.setdefault(
            "questionId",
            question_id
        )

        return jsonify(
            result
        ), 200

    except (
        ValueError,
        TypeError,
        FileNotFoundError
    ) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400


# ============================================================
# EXPLAIN WRONG ANSWER
# ============================================================

@tutor_bp.post("/wrong-answer")
def explain_wrong_answer():

    data = request.get_json(
        silent=True
    ) or {}

    try:

        # ----------------------------------------------------
        # Question
        # ----------------------------------------------------

        question = str(
            data.get(
                "question",
                ""
            )
        ).strip()

        if not question:

            raise ValueError(
                "Question cannot be empty."
            )

        # ----------------------------------------------------
        # Student answer
        # ----------------------------------------------------

        student_answer = str(
            data.get(
                "studentAnswer",
                ""
            )
        ).strip()

        # ----------------------------------------------------
        # Correct answer
        #
        # Optional when questionId is provided because
        # TutorService can resolve it from questions.json.
        # ----------------------------------------------------

        correct_answer_value = data.get(
            "correctAnswer"
        )

        if correct_answer_value is None:

            correct_answer = ""

        else:

            correct_answer = str(
                correct_answer_value
            ).strip()

        # ----------------------------------------------------
        # Language
        # ----------------------------------------------------

        language = normalize_language(
            data.get(
                "language",
                "en"
            )
        )

        # ----------------------------------------------------
        # Grade
        # ----------------------------------------------------

        grade = data.get(
            "grade"
        )

        if grade is not None:

            grade = validate_grade(
                grade
            )

        # ----------------------------------------------------
        # Optional IDs
        # ----------------------------------------------------

        topic_id = _normalize_optional_string(
            data.get(
                "topicId"
            )
        )

        subtopic_id = _normalize_optional_string(
            data.get(
                "subtopicId"
            )
        )

        lesson_id = _normalize_optional_string(
            data.get(
                "lessonId"
            )
        )

        question_id = _normalize_optional_string(
            data.get(
                "questionId"
            )
        )

        # ----------------------------------------------------
        # Optional lesson content
        # ----------------------------------------------------

        lesson_content = data.get(
            "lessonContent"
        )

        # ----------------------------------------------------
        # Resolve actual local data and generate explanation
        # ----------------------------------------------------

        result = (
            tutor_service.explain_wrong_answer(
                question=question,
                student_answer=student_answer,
                correct_answer=correct_answer,
                language=language,
                grade=grade,
                topic=data.get(
                    "topic"
                ),
                subtopic=data.get(
                    "subtopic"
                ),
                topic_id=topic_id,
                subtopic_id=subtopic_id,
                lesson_id=lesson_id,
                question_id=question_id,
                lesson_content=lesson_content
            )
        )

        # ----------------------------------------------------
        # Preserve / expose IDs
        # ----------------------------------------------------

        result.setdefault(
            "topicId",
            topic_id
        )

        result.setdefault(
            "subtopicId",
            subtopic_id
        )

        result.setdefault(
            "lessonId",
            lesson_id
        )

        result.setdefault(
            "questionId",
            question_id
        )

        return jsonify(
            result
        ), 200

    except (
        ValueError,
        TypeError,
        FileNotFoundError
    ) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400


# ============================================================
# STEP-BY-STEP SOLUTION
# ============================================================

@tutor_bp.post("/step-by-step")
def step_by_step():

    data = request.get_json(
        silent=True
    ) or {}

    try:

        # ----------------------------------------------------
        # Question
        # ----------------------------------------------------

        question = str(
            data.get(
                "question",
                ""
            )
        ).strip()

        if not question:

            raise ValueError(
                "Question cannot be empty."
            )

        # ----------------------------------------------------
        # Language
        # ----------------------------------------------------

        language = normalize_language(
            data.get(
                "language",
                "en"
            )
        )

        # ----------------------------------------------------
        # Grade
        # ----------------------------------------------------

        grade = data.get(
            "grade"
        )

        if grade is not None:

            grade = validate_grade(
                grade
            )

        # ----------------------------------------------------
        # Optional IDs
        # ----------------------------------------------------

        topic_id = _normalize_optional_string(
            data.get(
                "topicId"
            )
        )

        subtopic_id = _normalize_optional_string(
            data.get(
                "subtopicId"
            )
        )

        lesson_id = _normalize_optional_string(
            data.get(
                "lessonId"
            )
        )

        question_id = _normalize_optional_string(
            data.get(
                "questionId"
            )
        )

        # ----------------------------------------------------
        # Optional lesson content
        # ----------------------------------------------------

        lesson_content = data.get(
            "lessonContent"
        )

        # ----------------------------------------------------
        # Correct answer
        #
        # Can come from request or questions.json.
        # ----------------------------------------------------

        correct_answer_value = data.get(
            "correctAnswer"
        )

        correct_answer = (
            str(
                correct_answer_value
            ).strip()
            if correct_answer_value is not None
            else None
        )

        # ----------------------------------------------------
        # TutorService
        # ----------------------------------------------------

        result = (
            tutor_service.step_by_step_solution(
                question=question,
                language=language,
                grade=grade,
                topic=data.get(
                    "topic"
                ),
                subtopic=data.get(
                    "subtopic"
                ),
                topic_id=topic_id,
                subtopic_id=subtopic_id,
                lesson_id=lesson_id,
                question_id=question_id,
                student_answer=data.get(
                    "studentAnswer"
                ),
                correct_answer=correct_answer,
                lesson_content=lesson_content
            )
        )

        # ----------------------------------------------------
        # Preserve / expose IDs
        # ----------------------------------------------------

        result.setdefault(
            "topicId",
            topic_id
        )

        result.setdefault(
            "subtopicId",
            subtopic_id
        )

        result.setdefault(
            "lessonId",
            lesson_id
        )

        result.setdefault(
            "questionId",
            question_id
        )

        return jsonify(
            result
        ), 200

    except (
        ValueError,
        TypeError,
        FileNotFoundError
    ) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400


# ============================================================
# LESSON-BASED QUESTION
# ============================================================

@tutor_bp.post("/lesson-question")
def lesson_question():

    data = request.get_json(
        silent=True
    ) or {}

    try:

        # ----------------------------------------------------
        # Question
        # ----------------------------------------------------

        question = str(
            data.get(
                "question",
                ""
            )
        ).strip()

        if not question:

            raise ValueError(
                "Question cannot be empty."
            )

        # ----------------------------------------------------
        # Language
        # ----------------------------------------------------

        language = normalize_language(
            data.get(
                "language",
                "en"
            )
        )

        # ----------------------------------------------------
        # Grade
        # ----------------------------------------------------

        grade = data.get(
            "grade"
        )

        if grade is not None:

            grade = validate_grade(
                grade
            )

        # ----------------------------------------------------
        # IDs
        # ----------------------------------------------------

        topic_id = _normalize_optional_string(
            data.get(
                "topicId"
            )
        )

        subtopic_id = _normalize_optional_string(
            data.get(
                "subtopicId"
            )
        )

        lesson_id = _normalize_optional_string(
            data.get(
                "lessonId"
            )
        )

        question_id = _normalize_optional_string(
            data.get(
                "questionId"
            )
        )

        # ----------------------------------------------------
        # Lesson content
        # ----------------------------------------------------

        lesson_content = data.get(
            "lessonContent"
        )

        # ----------------------------------------------------
        # Let TutorService resolve local lesson data when
        # lessonContent was not manually supplied.
        # ----------------------------------------------------

        result = (
            tutor_service.answer_from_lesson(
                question=question,
                language=language,
                grade=grade,
                topic_id=topic_id,
                subtopic_id=subtopic_id,
                lesson_id=lesson_id,
                question_id=question_id,
                lesson_content=lesson_content
            )
        )

        # ----------------------------------------------------
        # Add IDs if the result does not already contain them.
        # ----------------------------------------------------

        result.setdefault(
            "topicId",
            topic_id
        )

        result.setdefault(
            "subtopicId",
            subtopic_id
        )

        result.setdefault(
            "lessonId",
            lesson_id
        )

        result.setdefault(
            "questionId",
            question_id
        )

        return jsonify(
            result
        ), 200

    except (
        ValueError,
        TypeError,
        FileNotFoundError
    ) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400


# ============================================================
# AVAILABLE LANGUAGES
# ============================================================

@tutor_bp.get("/languages")
def available_languages():

    return jsonify({
        "languages":
            get_available_languages()
    }), 200


# ============================================================
# TUTOR MODULE INFO
# ============================================================

@tutor_bp.get("/")
def tutor_info():

    return jsonify({
        "module": "AI Tutor",
        "status": "ready",
        "features": [
            "Question answering",
            "Wrong answer explanation",
            "Step-by-step solutions",
            "Lesson-based explanations",
            "English and Sinhala support",
            "Grade 6-11 support",
            "Local lesson and question data",
            "Local algebra equation solving"
        ]
    }), 200