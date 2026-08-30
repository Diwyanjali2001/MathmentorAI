from typing import Any, Dict, List, Optional

from algorithms.weakness_algorithm import (
    analyze_topic_performance,
    detect_weak_topics
)

from algorithms.topic_analysis import (
    analyze_topics
)

from algorithms.subtopic_analysis import (
    analyze_subtopics,
    get_weak_subtopics
)


class WeaknessDetector:
    """
    Detect student weaknesses from quiz performance
    at topic and subtopic levels.
    """

    # ========================================================
    # ANALYZE TOPIC SCORES
    # ========================================================

    @staticmethod
    def analyze_topics(
        topic_data: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:

        return analyze_topics(
            topic_data
        )

    # ========================================================
    # ANALYZE SUBTOPIC SCORES
    # ========================================================

    @staticmethod
    def analyze_subtopics(
        subtopic_data: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:

        return analyze_subtopics(
            subtopic_data
        )

    # ========================================================
    # DETECT WEAK TOPICS
    # ========================================================

    @staticmethod
    def detect_weak_topics(
        topic_results: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:

        return detect_weak_topics(
            topic_results
        )

    # ========================================================
    # COMPLETE WEAKNESS ANALYSIS
    # ========================================================

    @classmethod
    def analyze_student(
        cls,
        user_id: int,
        grade: int,
        topic_data: List[Dict[str, Any]],
        subtopic_data: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Run complete topic and subtopic weakness analysis.
        """

        # ----------------------------------------------------
        # Topic analysis
        # ----------------------------------------------------

        topic_results = cls.analyze_topics(
            topic_data
        )

        # ----------------------------------------------------
        # Subtopic analysis
        # ----------------------------------------------------

        subtopic_results = cls.analyze_subtopics(
            subtopic_data
        )

        # ----------------------------------------------------
        # Weak topics
        # ----------------------------------------------------

        weak_topics = cls.detect_weak_topics(
            topic_results
        )

        # ----------------------------------------------------
        # Weak subtopics
        # ----------------------------------------------------

        weak_subtopics = get_weak_subtopics(
            subtopic_results
        )

        # ----------------------------------------------------
        # Final response
        # ----------------------------------------------------

        return {
            "userId": user_id,
            "grade": grade,

            "topics": topic_results,

            "subtopics": subtopic_results,

            "weakTopics": weak_topics,

            "weakSubtopics": weak_subtopics,

            "weakTopicCount": len(
                weak_topics
            ),

            "weakSubtopicCount": len(
                weak_subtopics
            )
        }

    # ========================================================
    # ANALYZE ONE TOPIC
    # ========================================================

    @staticmethod
    def analyze_single_topic(
        topic_id: Any,
        topic_name: str,
        scores: List[float]
    ) -> Dict[str, Any]:

        return analyze_topic_performance(
            topic_id,
            topic_name,
            scores
        )

    # ========================================================
    # GET MOST CRITICAL WEAK TOPIC
    # ========================================================

    @staticmethod
    def get_critical_weak_topic(
        weak_topics: List[
            Dict[str, Any]
        ]
    ) -> Optional[
        Dict[str, Any]
    ]:

        if not weak_topics:
            return None

        return min(
            weak_topics,
            key=lambda item:
            float(
                item.get(
                    "averageScore",
                    100
                )
            )
        )


# ============================================================
# SERVICE INSTANCE
# ============================================================

weakness_detector = WeaknessDetector()