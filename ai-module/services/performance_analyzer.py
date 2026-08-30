from typing import Any, Dict, List

from algorithms.score_classifier import (
    classify_score,
    get_performance_details
)

from algorithms.weakness_algorithm import (
    calculate_average_score
)


class PerformanceAnalyzer:
    """
    Analyze overall student performance from
    quiz, topic, and subtopic results.
    """

    # ========================================================
    # CALCULATE OVERALL SCORE
    # ========================================================

    @staticmethod
    def calculate_overall_score(
        scores: List[float]
    ) -> float:
        """
        Calculate the average of all valid quiz scores.
        """

        return calculate_average_score(
            scores
        )


    # ========================================================
    # ANALYZE OVERALL PERFORMANCE
    # ========================================================

    @classmethod
    def analyze_overall_performance(
        cls,
        scores: List[float]
    ) -> Dict[str, Any]:

        average_score = (
            cls.calculate_overall_score(
                scores
            )
        )

        category = classify_score(
            average_score
        )

        details = get_performance_details(
            average_score
        )

        return {
            "averageScore": average_score,
            "performanceLevel": category,
            "description":
                details["description"],
            "isWeak":
                details["isWeak"],
            "isMedium":
                details["isMedium"],
            "isGood":
                details["isGood"],
            "isExcellent":
                details["isExcellent"],
            "attemptCount":
                len(scores)
        }


    # ========================================================
    # ANALYZE TOPIC PERFORMANCE
    # ========================================================

    @staticmethod
    def analyze_topic_performance(
        topic_results: List[Dict[str, Any]]
    ) -> Dict[str, Any]:

        if not topic_results:

            return {
                "averageScore": 0.0,
                "performanceLevel": "WEAK",
                "topicCount": 0,
                "weakTopicCount": 0
            }


        topic_scores = [
            float(
                topic.get(
                    "averageScore",
                    0
                )
            )
            for topic in topic_results
        ]


        average_score = round(
            sum(topic_scores)
            / len(topic_scores),
            2
        )


        weak_topic_count = sum(
            1
            for topic in topic_results
            if float(
                topic.get(
                    "averageScore",
                    0
                )
            ) < 60
        )


        return {
            "averageScore": average_score,
            "performanceLevel":
                classify_score(
                    average_score
                ),
            "topicCount":
                len(topic_results),
            "weakTopicCount":
                weak_topic_count
        }


    # ========================================================
    # ANALYZE SUBTOPIC PERFORMANCE
    # ========================================================

    @staticmethod
    def analyze_subtopic_performance(
        subtopic_results: List[Dict[str, Any]]
    ) -> Dict[str, Any]:

        if not subtopic_results:

            return {
                "averageScore": 0.0,
                "performanceLevel": "WEAK",
                "subtopicCount": 0,
                "weakSubtopicCount": 0
            }


        subtopic_scores = [
            float(
                subtopic.get(
                    "averageScore",
                    0
                )
            )
            for subtopic in subtopic_results
        ]


        average_score = round(
            sum(subtopic_scores)
            / len(subtopic_scores),
            2
        )


        weak_subtopic_count = sum(
            1
            for subtopic in subtopic_results
            if float(
                subtopic.get(
                    "averageScore",
                    0
                )
            ) < 60
        )


        return {
            "averageScore": average_score,
            "performanceLevel":
                classify_score(
                    average_score
                ),
            "subtopicCount":
                len(subtopic_results),
            "weakSubtopicCount":
                weak_subtopic_count
        }


    # ========================================================
    # COMPLETE PERFORMANCE REPORT
    # ========================================================

    @classmethod
    def build_performance_report(
        cls,
        user_id: int,
        grade: int,
        scores: List[float],
        topic_results: List[Dict[str, Any]],
        subtopic_results: List[Dict[str, Any]]
    ) -> Dict[str, Any]:

        overall = (
            cls.analyze_overall_performance(
                scores
            )
        )

        topic_analysis = (
            cls.analyze_topic_performance(
                topic_results
            )
        )

        subtopic_analysis = (
            cls.analyze_subtopic_performance(
                subtopic_results
            )
        )


        return {
            "userId": user_id,
            "grade": grade,

            "overall": overall,

            "topics": topic_results,

            "topicSummary":
                topic_analysis,

            "subtopics":
                subtopic_results,

            "subtopicSummary":
                subtopic_analysis
        }


# ============================================================
# SERVICE INSTANCE
# ============================================================

performance_analyzer = PerformanceAnalyzer()