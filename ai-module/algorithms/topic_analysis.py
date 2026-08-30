from typing import Any, Dict, List

from algorithms.weakness_algorithm import (
    calculate_average_score
)

from algorithms.score_classifier import (
    classify_score
)


def _normalize_scores(
    topic: Dict[str, Any]
) -> List[float]:
    """
    Convert different supported topic input formats
    into a list of scores.

    Supported formats:

    1. Historical scores
    {
        "scores": [55, 60, 48]
    }

    2. Single score
    {
        "score": 45
    }

    3. Correct answers / total questions
    {
        "correctAnswers": 4,
        "totalQuestions": 10
    }

    4. Explicit score history
    {
        "scores": [40, 50],
        "score": 45
    }

    Priority:
    scores -> score -> correctAnswers/totalQuestions
    """

    # --------------------------------------------------------
    # Format 1: Existing score history
    # --------------------------------------------------------

    scores = topic.get("scores")

    if isinstance(scores, list):

        valid_scores = []

        for value in scores:

            try:
                valid_scores.append(
                    float(value)
                )
            except (
                TypeError,
                ValueError
            ):
                continue

        if valid_scores:
            return valid_scores

    # --------------------------------------------------------
    # Format 2: Single average/current score
    # --------------------------------------------------------

    if topic.get("score") is not None:

        try:
            return [
                float(
                    topic.get("score")
                )
            ]

        except (
            TypeError,
            ValueError
        ):
            pass

    # --------------------------------------------------------
    # Format 3: Calculate score from
    # correct answers / total questions
    # --------------------------------------------------------

    correct_answers = topic.get(
        "correctAnswers"
    )

    total_questions = topic.get(
        "totalQuestions"
    )

    if (
        correct_answers is not None
        and total_questions is not None
    ):

        try:

            correct = float(
                correct_answers
            )

            total = float(
                total_questions
            )

            if total > 0:

                percentage = (
                    correct / total
                ) * 100

                return [
                    percentage
                ]

        except (
            TypeError,
            ValueError,
            ZeroDivisionError
        ):
            pass

    return []


def analyze_topic(
    topic_id: Any,
    topic_name: str,
    scores: List[float]
) -> Dict[str, Any]:
    """
    Produce a complete performance analysis
    for a single topic.
    """

    average_score = calculate_average_score(
        scores
    )

    return {
        "topicId": topic_id,
        "topicName": topic_name,
        "averageScore": average_score,
        "performanceLevel":
            classify_score(
                average_score
            ),
        "attemptCount": len(scores),
        "weak":
            average_score < 60
    }


def analyze_topics(
    topic_data: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Analyze multiple topics.

    Supported input:

    [
        {
            "topicId": "algebra",
            "topicName": "Algebra",
            "scores": [55, 60, 48]
        }
    ]

    Also supports:

    [
        {
            "topicId": "algebra",
            "topicName": "Algebra",
            "score": 45,
            "totalQuestions": 10,
            "correctAnswers": 4
        }
    ]
    """

    results = []

    if not isinstance(
        topic_data,
        list
    ):
        return results

    for topic in topic_data:

        if not isinstance(
            topic,
            dict
        ):
            continue

        topic_id = topic.get(
            "topicId"
        )

        topic_name = topic.get(
            "topicName"
        )

        if not topic_name:
            topic_name = (
                topic.get(
                    "name"
                )
                or "Unknown Topic"
            )

        if topic_id is None:
            continue

        scores = _normalize_scores(
            topic
        )

        # ----------------------------------------------------
        # Preserve explicitly supplied attempt count
        # ----------------------------------------------------

        result = analyze_topic(
            topic_id,
            topic_name,
            scores
        )

        if topic.get(
            "attemptCount"
        ) is not None:

            try:

                result["attemptCount"] = int(
                    topic.get(
                        "attemptCount"
                    )
                )

            except (
                TypeError,
                ValueError
            ):
                pass

        results.append(
            result
        )

    return results


def rank_topics_by_performance(
    topic_results: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Rank weakest topics first.
    """

    return sorted(
        topic_results,
        key=lambda item:
        float(
            item.get(
                "averageScore",
                0
            )
        )
    )