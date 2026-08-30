from flask import Blueprint, jsonify, request

from services.recommendation_engine import (
    recommendation_engine
)

from utils.validators import validate_grade


# ============================================================
# BLUEPRINT
# ============================================================

recommendation_bp = Blueprint(
    "recommendation",
    __name__
)


# ============================================================
# GENERATE RECOMMENDATIONS
# ============================================================

@recommendation_bp.post("/generate")
def generate_recommendations():

    data = request.get_json(
        silent=True
    ) or {}

    try:

        grade = validate_grade(
            data.get("grade")
        )

        weak_topics = data.get(
            "weakTopics",
            []
        )

        weak_subtopics = data.get(
            "weakSubtopics",
            []
        )

        recommendations = (
            recommendation_engine
            .build_final_recommendations(
                student_grade=grade,
                weak_topics=weak_topics,
                weak_subtopics=weak_subtopics
            )
        )

        return jsonify({
            "success": True,
            "grade": grade,
            "recommendations":
                recommendations
        }), 200

    except (ValueError, TypeError) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400


# ============================================================
# HEALTH / INFO
# ============================================================

@recommendation_bp.get("/")
def recommendation_info():

    return jsonify({
        "module": "recommendation",
        "status": "ready"
    }), 200