from flask import Blueprint, jsonify, request

from utils.data_loader import (
    list_topic_lessons,
    list_lessons,
    load_lesson,
    load_lesson_metadata,
    _normalize_language,
)


lesson_bp = Blueprint(
    "lessons",
    __name__
)


# ============================================================
# GET LESSON LIST
# ============================================================
#
# GET /api/ai/lessons
#
# Example:
# /api/ai/lessons?grade=10&subject=algebra&language=en
#
# ============================================================

@lesson_bp.get("/")
def get_lessons():

    try:

        grade = request.args.get("grade", type=int)

        subject = (
            request.args.get(
                "subject",
                "algebra"
            )
            .strip()
            .lower()
        )

        language = _normalize_language(
            request.args.get(
                "language",
                "en"
            )
        )

        if grade is None:
            return jsonify({
                "success": False,
                "error": "Grade is required."
            }), 400

        if grade < 6 or grade > 11:
            return jsonify({
                "success": False,
                "error":
                    "Grade must be between 6 and 11."
            }), 400

        # ----------------------------------------------------
        # Get lesson definitions from topic_data
        # ----------------------------------------------------

        topic_lessons = list_topic_lessons(
            subject=subject,
            grade=grade
        )

        lessons = []

        for lesson in topic_lessons:

            if not isinstance(lesson, dict):
                continue

            lesson_id = lesson.get(
                "lessonId"
            )

            if not lesson_id:
                continue

            lessons.append({
                "lessonId": lesson_id,
                "lessonTitle":
                    lesson.get(
                        "lessonTitle",
                        "Untitled Lesson"
                    ),
                "order":
                    lesson.get(
                        "order",
                        0
                    ),
                "subtopics":
                    lesson.get(
                        "subtopics",
                        []
                    )
            })

        # ----------------------------------------------------
        # Fallback to physical lesson folders
        # ----------------------------------------------------

        if not lessons:

            lesson_ids = list_lessons(
                subject=subject,
                grade=grade
            )

            for index, lesson_id in enumerate(
                lesson_ids,
                start=1
            ):

                try:

                    metadata = (
                        load_lesson_metadata(
                            subject=subject,
                            grade=grade,
                            lesson_id=lesson_id
                        )
                    )

                    lessons.append({
                        "lessonId": lesson_id,
                        "lessonTitle":
                            metadata.get(
                                "title",
                                lesson_id
                            ),
                        "order": index,
                        "subtopics": []
                    })

                except (
                    FileNotFoundError,
                    ValueError
                ):

                    continue

        # ----------------------------------------------------
        # Add language availability
        # ----------------------------------------------------

        result = []

        for lesson in lessons:

            lesson_id = lesson[
                "lessonId"
            ]

            try:

                metadata = (
                    load_lesson_metadata(
                        subject=subject,
                        grade=grade,
                        lesson_id=lesson_id
                    )
                )

            except (
                FileNotFoundError,
                ValueError
            ):

                metadata = {}

            result.append({
                "lessonId":
                    lesson_id,

                "lessonTitle":
                    lesson.get(
                        "lessonTitle",
                        metadata.get(
                            "title",
                            "Untitled Lesson"
                        )
                    ),

                "order":
                    lesson.get(
                        "order",
                        0
                    ),

                "subtopics":
                    lesson.get(
                        "subtopics",
                        []
                    ),

                "grade":
                    grade,

                "subject":
                    metadata.get(
                        "subject",
                        "Mathematics"
                    ),

                "topic":
                    metadata.get(
                        "topic",
                        subject.title()
                    ),

                "language":
                    language,

                "availableLanguages":
                    metadata.get(
                        "availableLanguages",
                        {
                            "en": True,
                            "si": True
                        }
                    )
            })

        result.sort(
            key=lambda item:
                item.get("order", 0)
        )

        return jsonify({
            "success": True,
            "grade": grade,
            "subject": subject,
            "language": language,
            "count": len(result),
            "lessons": result
        }), 200

    except (
        ValueError,
        TypeError
    ) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400

    except Exception as exc:

        return jsonify({
            "success": False,
            "error":
                "Failed to load lessons."
        }), 500


# ============================================================
# GET SINGLE LESSON
# ============================================================
#
# GET /api/ai/lessons/{lesson_id}
#
# ============================================================

@lesson_bp.get("/<lesson_id>")
def get_lesson(lesson_id):

    try:

        grade = request.args.get(
            "grade",
            type=int
        )

        subject = (
            request.args.get(
                "subject",
                "algebra"
            )
            .strip()
            .lower()
        )

        language = _normalize_language(
            request.args.get(
                "language",
                "en"
            )
        )

        if grade is None:
            return jsonify({
                "success": False,
                "error": "Grade is required."
            }), 400

        if grade < 6 or grade > 11:
            return jsonify({
                "success": False,
                "error":
                    "Grade must be between 6 and 11."
            }), 400

        lesson = load_lesson(
            subject=subject,
            topic=subject,
            grade=grade,
            lesson_id=lesson_id,
            language=language
        )

        metadata = {}

        try:

            metadata = load_lesson_metadata(
                subject=subject,
                grade=grade,
                lesson_id=lesson_id
            )

        except (
            FileNotFoundError,
            ValueError
        ):

            pass

        return jsonify({
            "success": True,
            "lesson": lesson,
            "metadata": metadata
        }), 200

    except FileNotFoundError:

        return jsonify({
            "success": False,
            "error": "Lesson not found."
        }), 404

    except (
        ValueError,
        TypeError
    ) as exc:

        return jsonify({
            "success": False,
            "error": str(exc)
        }), 400

    except Exception:

        return jsonify({
            "success": False,
            "error":
                "Failed to load lesson."
        }), 500