from typing import Dict


# ============================================================
# SCORE CLASSIFICATION
# ============================================================

def validate_score(score: float) -> float:
    """
    Validate and normalize a score.

    Valid range:
        0 <= score <= 100
    """

    try:
        score = float(score)
    except (TypeError, ValueError):
        raise ValueError(
            "Score must be a valid number."
        )

    if not 0 <= score <= 100:
        raise ValueError(
            "Score must be between 0 and 100."
        )

    return score


# ============================================================
# CLASSIFY SCORE
# ============================================================

def classify_score(score: float) -> str:
    """
    Classify student performance.

    0 - 49   -> WEAK
    50 - 59  -> MEDIUM
    60 - 69  -> GOOD
    70 - 100 -> EXCELLENT
    """

    score = validate_score(score)

    if score < 50:
        return "WEAK"

    if score < 60:
        return "MEDIUM"

    if score < 70:
        return "GOOD"

    return "EXCELLENT"


# ============================================================
# GET SCORE RANGE
# ============================================================

def get_score_range(
    category: str
) -> Dict[str, float]:
    """
    Return the numerical range for a performance category.
    """

    category = category.upper().strip()

    ranges = {
        "WEAK": {
            "min": 0,
            "max": 49
        },

        "MEDIUM": {
            "min": 50,
            "max": 59
        },

        "GOOD": {
            "min": 60,
            "max": 69
        },

        "EXCELLENT": {
            "min": 70,
            "max": 100
        }
    }

    if category not in ranges:
        raise ValueError(
            f"Invalid performance category: {category}"
        )

    return ranges[category]


# ============================================================
# CHECK CATEGORY
# ============================================================

def is_category(
    score: float,
    category: str
) -> bool:
    """
    Check whether a score belongs to a category.
    """

    return (
        classify_score(score)
        == category.upper().strip()
    )


# ============================================================
# CHECK WEAK
# ============================================================

def is_weak_score(
    score: float
) -> bool:
    """
    Return True if score is in Weak category.
    """

    return classify_score(score) == "WEAK"


# ============================================================
# CHECK MEDIUM
# ============================================================

def is_medium_score(
    score: float
) -> bool:
    """
    Return True if score is in Medium category.
    """

    return classify_score(score) == "MEDIUM"


# ============================================================
# CHECK GOOD
# ============================================================

def is_good_score(
    score: float
) -> bool:
    """
    Return True if score is in Good category.
    """

    return classify_score(score) == "GOOD"


# ============================================================
# CHECK EXCELLENT
# ============================================================

def is_excellent_score(
    score: float
) -> bool:
    """
    Return True if score is in Excellent category.
    """

    return classify_score(score) == "EXCELLENT"


# ============================================================
# GET CATEGORY DESCRIPTION
# ============================================================

def get_category_description(
    category: str
) -> str:
    """
    Return a human-readable description
    for the performance category.
    """

    category = category.upper().strip()

    descriptions = {

        "WEAK":
            "The student needs additional support "
            "and revision in this area.",

        "MEDIUM":
            "The student has a basic understanding "
            "but requires additional practice.",

        "GOOD":
            "The student demonstrates a good "
            "understanding of the topic.",

        "EXCELLENT":
            "The student demonstrates excellent "
            "understanding of the topic."
    }

    if category not in descriptions:
        raise ValueError(
            f"Invalid performance category: {category}"
        )

    return descriptions[category]


# ============================================================
# GET COMPLETE PERFORMANCE INFORMATION
# ============================================================

def get_performance_details(
    score: float
) -> Dict:

    score = validate_score(score)

    category = classify_score(
        score
    )

    score_range = get_score_range(
        category
    )

    description = get_category_description(
        category
    )

    return {
        "score": score,
        "category": category,
        "range": score_range,
        "description": description,
        "isWeak": category == "WEAK",
        "isMedium": category == "MEDIUM",
        "isGood": category == "GOOD",
        "isExcellent": category == "EXCELLENT"
    }