from typing import Any, Dict, Iterable, List, Optional


# ============================================================
# SAFE INTEGER
# ============================================================

def safe_int(
    value: Any,
    default: Optional[int] = None
) -> Optional[int]:

    try:
        return int(value)
    except (TypeError, ValueError):
        return default


# ============================================================
# SAFE FLOAT
# ============================================================

def safe_float(
    value: Any,
    default: Optional[float] = None
) -> Optional[float]:

    try:
        return float(value)
    except (TypeError, ValueError):
        return default


# ============================================================
# ROUND SCORE
# ============================================================

def round_score(
    score: float,
    digits: int = 2
) -> float:

    return round(
        float(score),
        digits
    )


# ============================================================
# REMOVE DUPLICATES BY KEY
# ============================================================

def unique_by_key(
    items: Iterable[Dict[str, Any]],
    key: str
) -> List[Dict[str, Any]]:

    seen = set()

    result = []

    for item in items:

        value = item.get(
            key
        )

        if value in seen:
            continue

        seen.add(
            value
        )

        result.append(
            item
        )

    return result


# ============================================================
# GROUP BY KEY
# ============================================================

def group_by_key(
    items: Iterable[Dict[str, Any]],
    key: str
) -> Dict[Any, List[Dict[str, Any]]]:

    grouped: Dict[
        Any,
        List[Dict[str, Any]]
    ] = {}

    for item in items:

        value = item.get(
            key
        )

        grouped.setdefault(
            value,
            []
        ).append(
            item
        )

    return grouped


# ============================================================
# GET NESTED VALUE
# ============================================================

def get_nested(
    data: Dict[str, Any],
    *keys: str,
    default: Any = None
) -> Any:

    current = data

    for key in keys:

        if not isinstance(
            current,
            dict
        ):
            return default

        if key not in current:
            return default

        current = current[key]

    return current


# ============================================================
# CLAMP NUMBER
# ============================================================

def clamp(
    value: float,
    minimum: float,
    maximum: float
) -> float:

    return max(
        minimum,
        min(
            value,
            maximum
        )
    )


# ============================================================
# CALCULATE PERCENTAGE
# ============================================================

def calculate_percentage(
    value: float,
    total: float
) -> float:

    if total == 0:
        return 0.0

    return round(
        (value / total) * 100,
        2
    )


# ============================================================
# SORT BY SCORE
# ============================================================

def sort_by_score(
    items: List[Dict[str, Any]],
    ascending: bool = True
) -> List[Dict[str, Any]]:

    return sorted(
        items,
        key=lambda item:
        float(
            item.get(
                "averageScore",
                0
            )
        ),
        reverse=not ascending
    )