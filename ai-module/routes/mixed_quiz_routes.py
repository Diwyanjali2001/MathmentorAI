from flask import Blueprint, jsonify, request

from services.mixed_quiz_generator import (
    mixed_quiz_generator
)

from utils.data_loader import (
    load_questions
)

from utils.validators import (
    validate_grade,
    validate_question_count
)


# ============================================================
# BLUEPRINT
# ============================================================

mixed_quiz_bp = Blueprint(
    "mixed_quiz",
    __name__
)


# ============================================================
# NORMALIZE LANGUAGE
# ============================================================

def _normalize_language(
    language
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


# ============================================================
# GENERATE MIXED QUIZ
# ============================================================

@mixed_quiz_bp.post("/generate")
def generate_mixed_quiz():

    data = request.get_json(
        silent=True
    ) or {}

    try:

        # ----------------------------------------------------
        # Validate grade
        # ----------------------------------------------------

        grade = validate_grade(
            data.get(
                "grade"
            )
        )

        # ----------------------------------------------------
        # Validate question count
        # ----------------------------------------------------

        question_count = validate_question_count(
            data.get(
                "questionCount",
                10
            ),
            minimum=1,
            maximum=30
        )

        # ----------------------------------------------------
        # Normalize language
        # ----------------------------------------------------

        language = _normalize_language(
            data.get(
                "language",
                "en"
            )
        )

        # ----------------------------------------------------
        # Weak topic IDs
        # ----------------------------------------------------

        weak_topic_ids = data.get(
            "weakTopicIds",
            []
        )

        if weak_topic_ids is None:
            weak_topic_ids = []

        if not isinstance(
            weak_topic_ids,
            list
        ):
            raise ValueError(
                "weakTopicIds must be a list."
            )

        # ----------------------------------------------------
        # Optional questions supplied by caller
        # ----------------------------------------------------

        questions = data.get(
            "questions"
        )

        # ----------------------------------------------------
        # Automatically load the real local question data
        # when the request does not provide questions.
        #
        # This allows Postman / frontend to send only:
        # grade, questionCount, weakTopicIds and language.
        # ----------------------------------------------------

        if not questions:

            questions = load_questions(
                subject="algebra",
                grade=grade,
                language=language
            )

        # ----------------------------------------------------
        # Validate question collection
        # ----------------------------------------------------

        if not isinstance(
            questions,
            list
        ):
            raise ValueError(
                "questions must be a list."
            )

        if not questions:

            raise ValueError(
                "No questions are available "
                f"for grade {grade} "
                f"in language {language}."
            )

        # ----------------------------------------------------
        # Debug information
        # ----------------------------------------------------

        print(
            "=================================================="
        )
        print(
            "MIXED QUIZ REQUEST"
        )
        print(
            f"Grade: {grade}"
        )
        print(
            f"Language: {language}"
        )
        print(
            f"Requested question count: {question_count}"
        )
        print(
            f"Weak topic IDs: {weak_topic_ids}"
        )
        print(
            f"Available questions: {len(questions)}"
        )
        print(
            "=================================================="
        )

        # ----------------------------------------------------
        # Generate quiz
        # ----------------------------------------------------

        result = (
            mixed_quiz_generator.generate(
                questions=questions,
                student_grade=grade,
                question_count=question_count,
                weak_topic_ids=weak_topic_ids,
                language=language
            )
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
# DEFAULT QUESTION COUNT
# ============================================================

@mixed_quiz_bp.get("/default-count")
def default_mixed_quiz_count():

    from config.settings import settings

    return jsonify({
        "defaultQuestionCount":
            settings.MIXED_QUIZ_DEFAULT_COUNT,

        "maximumQuestionCount":
            settings.MIXED_QUIZ_MAX_COUNT
    }), 200


# ============================================================
# OPTIONAL QUESTION DATA INFO
# ============================================================

@mixed_quiz_bp.get("/question-data-info")
def question_data_info():

    try:

        grade = validate_grade(
            request.args.get(
                "grade"
            )
        )

        language = _normalize_language(
            request.args.get(
                "language",
                "en"
            )
        )

        questions = load_questions(
            subject="algebra",
            grade=grade,
            language=language
        )

        return jsonify({
            "subject": "algebra",
            "grade": grade,
            "language": language,
            "questionCount": len(
                questions
            )
        }), 200

    except (
        ValueError,
        TypeError,
        FileNotFoundError
    ) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400
