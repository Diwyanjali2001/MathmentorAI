from flask import Blueprint, jsonify, request

from services.quiz_analyzer import quiz_analyzer
from utils.validators import validate_grade


quiz_bp = Blueprint(
    "quiz",
    __name__
)


@quiz_bp.post("/analyze")
def analyze_quiz():

    data = request.get_json(
        silent=True
    ) or {}

    try:

        user_id = int(
            data.get("userId")
        )

        grade = validate_grade(
            data.get("grade")
        )

        quiz_id = data.get(
            "quizId"
        )

        if quiz_id is not None:
            quiz_id = int(
                quiz_id
            )

        answers = data.get(
            "answers",
            []
        )

        result = (
            quiz_analyzer.build_quiz_report(
                quiz_id=quiz_id,
                user_id=user_id,
                answers=answers
            )
        )

        result["grade"] = grade

        return jsonify(
            result
        ), 200

    except (ValueError, TypeError) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400


@quiz_bp.post("/score")
def calculate_quiz_score():

    data = request.get_json(
        silent=True
    ) or {}

    try:

        correct_answers = int(
            data.get(
                "correctAnswers",
                0
            )
        )

        total_questions = int(
            data.get(
                "totalQuestions",
                0
            )
        )

        result = {
            "score":
                quiz_analyzer.calculate_score(
                    correct_answers,
                    total_questions
                )
        }

        return jsonify(
            result
        ), 200

    except (ValueError, TypeError) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400