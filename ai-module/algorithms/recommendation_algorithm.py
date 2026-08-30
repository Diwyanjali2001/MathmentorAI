from typing import Any, Dict, List


def determine_recommendation_type(
    average_score: float
) -> str:

    if average_score < 40:
        return "REQUIRED_REVISION"

    if average_score < 50:
        return "HIGH_PRIORITY_REVISION"

    if average_score < 60:
        return "REVISION"

    if average_score < 70:
        return "PRACTICE"

    return "ADVANCED"


def generate_topic_recommendation(
    topic: Dict[str, Any],
    student_grade: int
) -> Dict[str, Any]:

    topic_id = topic.get(
        "topicId"
    )

    topic_name = topic.get(
        "topicName",
        "Unknown Topic"
    )

    average_score = float(
        topic.get(
            "averageScore",
            0
        )
    )

    recommendation_type = (
        determine_recommendation_type(
            average_score
        )
    )

    return {
        "topicId": topic_id,
        "topicName": topic_name,
        "averageScore": average_score,
        "type": recommendation_type,
        "recommendedGrade": student_grade,
        "reason":
            f"Performance in {topic_name} "
            f"is {average_score}%. "
            "Additional learning support is recommended."
    }


def generate_recommendations(
    weak_topics: List[Dict[str, Any]],
    student_grade: int
) -> List[Dict[str, Any]]:
    """
    Generate recommendations from weak topics.
    """

    recommendations = []

    for topic in weak_topics:

        average_score = float(
            topic.get(
                "averageScore",
                0
            )
        )

        if average_score >= 60:
            continue

        recommendations.append(
            generate_topic_recommendation(
                topic,
                student_grade
            )
        )

    recommendations.sort(
        key=lambda item:
        item["averageScore"]
    )

    return recommendations


def add_revision_recommendation(
    recommendation: Dict[str, Any],
    revision_grade: int,
    reason: str
) -> Dict[str, Any]:

    updated = dict(
        recommendation
    )

    updated[
        "recommendedGrade"
    ] = revision_grade

    updated[
        "reason"
    ] = reason

    updated[
        "revision"
    ] = True

    return updated