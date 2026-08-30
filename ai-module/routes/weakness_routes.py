from flask import Blueprint, jsonify, request

from services.weakness_detector import weakness_detector
from utils.validators import validate_grade


weakness_bp = Blueprint(
    "weakness",
    __name__
)


@weakness_bp.post("/analyze")
def analyze_weakness():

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

        topic_data = data.get(
            "topics",
            []
        )

        subtopic_data = data.get(
            "subtopics",
            []
        )

        result = (
            weakness_detector.analyze_student(
                user_id=user_id,
                grade=grade,
                topic_data=topic_data,
                subtopic_data=subtopic_data
            )
        )

        return jsonify(
            result
        ), 200

    except (ValueError, TypeError) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400