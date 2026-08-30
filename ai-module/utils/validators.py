from typing import Any, Dict, List


# ============================================================
# GRADE VALIDATION
# ============================================================

def validate_grade(
    grade: Any
) -> int:

    try:
        grade = int(grade)
    except (TypeError, ValueError):
        raise ValueError(
            "Grade must be a valid integer."
        )

    if grade < 6 or grade > 11:
        raise ValueError(
            "Grade must be between 6 and 11."
        )

    return grade


# ============================================================
# SCORE VALIDATION
# ============================================================

def validate_score(
    score: Any
) -> float:

    try:
        score = float(score)
    except (TypeError, ValueError):
        raise ValueError(
            "Score must be a valid number."
        )

    if score < 0 or score > 100:
        raise ValueError(
            "Score must be between 0 and 100."
        )

    return score


# ============================================================
# QUESTION COUNT VALIDATION
# ============================================================

def validate_question_count(
    count: Any,
    minimum: int = 1,
    maximum: int = 30
) -> int:

    try:
        count = int(count)
    except (TypeError, ValueError):
        raise ValueError(
            "Question count must be an integer."
        )

    if count < minimum:
        raise ValueError(
            f"Question count must be at least {minimum}."
        )

    if count > maximum:
        raise ValueError(
            f"Question count cannot exceed {maximum}."
        )

    return count


# ============================================================
# REQUIRED STRING VALIDATION
# ============================================================

def validate_required_string(
    value: Any,
    field_name: str
) -> str:

    if value is None:
        raise ValueError(
            f"{field_name} is required."
        )

    value = str(value).strip()

    if not value:
        raise ValueError(
            f"{field_name} cannot be empty."
        )

    return value


# ============================================================
# QUESTION VALIDATION
# ============================================================

def validate_question(
    question: Dict[str, Any]
) -> Dict[str, Any]:

    if not isinstance(question, dict):
        raise ValueError(
            "Question must be an object."
        )

    if question.get("questionId") is None:
        raise ValueError(
            "Question ID is required."
        )

    if not question.get("questionText"):
        raise ValueError(
            "Question text is required."
        )

    if question.get("grade") is not None:
        validate_grade(
            question["grade"]
        )

    return question


# ============================================================
# QUESTIONS LIST VALIDATION
# ============================================================

def validate_questions(
    questions: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:

    if not isinstance(questions, list):
        raise ValueError(
            "Questions must be a list."
        )

    validated = []

    for question in questions:

        validated.append(
            validate_question(
                question
            )
        )

    return validated