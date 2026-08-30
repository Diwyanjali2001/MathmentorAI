from typing import Any, Dict, List

from algorithms.weakness_algorithm import (
    calculate_average_score
)

from algorithms.score_classifier import (
    classify_score
)


def _normalize_scores(
    subtopic: Dict[str, Any]
) -> List[float]:
    """
    Convert supported subtopic input formats
    into a list of scores.

    Supported:

    {
        "scores": [40, 50]
    }

    OR

    {
        "score": 30
    }

    OR

    {
        "correctAnswers": 2,
        "totalQuestions": 5
    }
    """

    # --------------------------------------------------------
    # Existing score history
    # --------------------------------------------------------

    scores = subtopic.get(
        "scores"
    )

    if isinstance(
        scores,
        list
    ):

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
    # Single score
    # --------------------------------------------------------

    if subtopic.get(
        "score"
    ) is not None:

        try:

            return [
                float(
                    subtopic.get(
                        "score"
                    )
                )
            ]

        except (
            TypeError,
            ValueError
        ):
            pass

    # --------------------------------------------------------
    # Calculate percentage
    # --------------------------------------------------------

    correct_answers = subtopic.get(
        "correctAnswers"
    )

    total_questions = subtopic.get(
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


def analyze_subtopic(
    subtopic_id: Any,
    subtopic_name: str,
    topic_id: Any,
    scores: List[float]
) -> Dict[str, Any]:
    """
    Analyze performance for a subtopic.
    """

    average_score = calculate_average_score(
        scores
    )

    return {
        "subtopicId": subtopic_id,
        "subtopicName": subtopic_name,
        "topicId": topic_id,
        "averageScore": average_score,
        "performanceLevel":
            classify_score(
                average_score
            ),
        "attemptCount": len(scores),
        "weak":
            average_score < 60
    }


def analyze_subtopics(
    subtopic_data: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Analyze multiple subtopics.
    """

    results = []

    if not isinstance(
        subtopic_data,
        list
    ):
        return results

    for subtopic in subtopic_data:

        if not isinstance(
            subtopic,
            dict
        ):
            continue

        subtopic_id = subtopic.get(
            "subtopicId"
        )

        topic_id = subtopic.get(
            "topicId"
        )

        subtopic_name = subtopic.get(
            "subtopicName"
        )

        if not subtopic_name:
            subtopic_name = (
                subtopic.get(
                    "name"
                )
                or "Unknown Subtopic"
            )

        if subtopic_id is None:
            continue

        if topic_id is None:
            continue

        scores = _normalize_scores(
            subtopic
        )

        result = analyze_subtopic(
            subtopic_id,
            subtopic_name,
            topic_id,
            scores
        )

        if subtopic.get(
            "attemptCount"
        ) is not None:

            try:

                result["attemptCount"] = int(
                    subtopic.get(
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


def get_weak_subtopics(
    subtopic_results: List[Dict[str, Any]]
) -> List[Dict[str, Any]]:
    """
    Return weak subtopics sorted by
    lowest average score first.
    """

    weak_subtopics = [
        result
        for result in subtopic_results
        if result.get(
            "averageScore",
            0
        ) < 60
    ]

    return sorted(
        weak_subtopics,
        key=lambda item:
        float(
            item.get(
                "averageScore",
                0
            )
        )
    )