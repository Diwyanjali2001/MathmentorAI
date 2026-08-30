import json
from pathlib import Path

from models.schemas import (
    GradeAccessRequest,
    GradeAccessResponse
)


# ============================================================
# CURRICULUM MAP
# ============================================================

BASE_DIR = Path(__file__).resolve().parent

CURRICULUM_MAP_PATH = (
    BASE_DIR / "curriculum_map.json"
)


def _load_curriculum_map():
    """
    Load grade access rules from curriculum_map.json.
    """

    try:
        with open(
            CURRICULUM_MAP_PATH,
            "r",
            encoding="utf-8"
        ) as file:

            return json.load(file)

    except FileNotFoundError:

        raise RuntimeError(
            "curriculum_map.json was not found."
        )

    except json.JSONDecodeError as exc:

        raise RuntimeError(
            f"Invalid curriculum_map.json: {exc}"
        )


CURRICULUM_MAP = _load_curriculum_map()


# ============================================================
# VALIDATE GRADE
# ============================================================

def validate_grade(grade: int) -> bool:
    """
    Check whether grade is within Math Mentor scope.
    """

    return grade in range(6, 12)


# ============================================================
# GET ACCESSIBLE GRADES
# ============================================================

def get_accessible_grades(
    student_grade: int
) -> list[int]:

    if not validate_grade(student_grade):

        raise ValueError(
            "Student grade must be between 6 and 11."
        )

    grade_data = CURRICULUM_MAP.get(
        str(student_grade)
    )

    if not grade_data:

        raise ValueError(
            f"No curriculum rule found for grade "
            f"{student_grade}."
        )

    return grade_data[
        "accessible_grades"
    ]


# ============================================================
# GET CURRENT GRADE
# ============================================================

def get_current_grade(
    student_grade: int
) -> int:

    if not validate_grade(student_grade):

        raise ValueError(
            "Student grade must be between 6 and 11."
        )

    return CURRICULUM_MAP[
        str(student_grade)
    ]["current_grade"]


# ============================================================
# CHECK GRADE ACCESS
# ============================================================

def is_grade_access_allowed(
    student_grade: int,
    requested_grade: int
) -> bool:

    if not validate_grade(student_grade):

        return False

    if not validate_grade(requested_grade):

        return False

    accessible_grades = (
        get_accessible_grades(
            student_grade
        )
    )

    return requested_grade in accessible_grades


# ============================================================
# EXPLAIN GRADE ACCESS
# ============================================================

def explain_grade_access(
    student_grade: int,
    requested_grade: int
) -> str:

    if not validate_grade(
        student_grade
    ):

        return (
            "Student grade must be between "
            "Grade 6 and Grade 11."
        )

    if not validate_grade(
        requested_grade
    ):

        return (
            "Requested grade must be between "
            "Grade 6 and Grade 11."
        )


    if requested_grade > student_grade:

        return (
            f"Grade {requested_grade} is above the "
            f"student's current Grade {student_grade}. "
            "Future-grade content is not available."
        )


    if requested_grade == student_grade:

        return (
            f"Grade {student_grade} is the student's "
            "current grade and is available as the "
            "default learning level."
        )


    return (
        f"Grade {requested_grade} is a previous grade "
        f"available to a Grade {student_grade} student "
        "for optional revision."
    )


# ============================================================
# BUILD ACCESS RESPONSE
# ============================================================

def check_grade_access(
    request: GradeAccessRequest
) -> GradeAccessResponse:

    allowed = is_grade_access_allowed(
        request.student_grade,
        request.requested_grade
    )

    reason = explain_grade_access(
        request.student_grade,
        request.requested_grade
    )

    return GradeAccessResponse(
        student_grade=request.student_grade,
        requested_grade=request.requested_grade,
        allowed=allowed,
        reason=reason
    )