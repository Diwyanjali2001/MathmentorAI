from typing import Any, Dict, List

from algorithms.score_classifier import classify_score


def calculate_average_score(scores: List[float]) -> float:
    """
    Calculate the average score from a list of quiz scores.
    """

    if not scores:
        return 0.0

    valid_scores = [
        float(score)
        for score in scores
        if 0 <= float(score) <= 100
    ]

    if not valid_scores:
        return 0.0

    return round(
        sum(valid_scores) / len(valid_scores),
        2
    )


def calculate_weakness_severity(
    average_score: float
) -> str:
    """
    Determine weakness severity.

    0-39   -> HIGH
    40-49  -> MODERATE
    50-59  -> LOW
    60+     -> NONE
    """

    if average_score < 40:
        return "HIGH"

    if average_score < 50:
        return "MODERATE"

    if average_score < 60:
        return "LOW"

    return "NONE"


def analyze_topic_performance(
    topic_id: int,
    topic_name: str,
    scores: List[float]
) -> Dict[str, Any]:
    """
    Analyze performance for one topic.
    """

    average_score = calculate_average_score(
        scores
    )

    category = classify_score(
        average_score
    )

    severity = calculate_weakness_severity(
        average_score
    )

    return {
        "topicId": topic_id,
        "topicName": topic_name,
        "averageScore": average_score,
        "performanceLevel": category,
        "weak": average_score < 60,
        "severity": severity,
        "attemptCount": len(scores)
    }


def detect_weak_topics(
    topic_results: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Return topics with average performance below 60.
    """

    weak_topics = []

    for topic in topic_results:

        average_score = float(
            topic.get(
                "averageScore",
                0
            )
        )

        if average_score < 60:

            weak_topics.append(topic)

    weak_topics.sort(
        key=lambda item:
        float(
            item.get(
                "averageScore",
                0
            )
        )
    )

    return weak_topics