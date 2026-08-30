from typing import Any, Dict, List, Optional

from algorithms.recommendation_algorithm import (
    generate_recommendations,
    determine_recommendation_type,
    add_revision_recommendation
)

from curriculum.grade_rules import (
    is_grade_access_allowed
)

from curriculum.prerequisite_rules import (
    find_prerequisite
)


class RecommendationEngine:
    """
    Generate personalized learning recommendations.

    Main responsibilities:
    - Recommend current-grade learning
    - Recommend lower-grade revision when needed
    - Respect grade access rules
    - Use weak topics/subtopics
    - Use prerequisite relationships
    """

    # ========================================================
    # BUILD BASIC RECOMMENDATIONS
    # ========================================================

    @staticmethod
    def build_basic_recommendations(
        weak_topics: List[Dict[str, Any]],
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Convert weak-topic analysis into recommendations.
        """

        return generate_recommendations(
            weak_topics=weak_topics,
            student_grade=student_grade
        )

    # ========================================================
    # CHECK REVISION GRADE
    # ========================================================

    @staticmethod
    def can_recommend_revision(
        student_grade: int,
        revision_grade: int
    ) -> bool:
        """
        Make sure a lower grade can legally be recommended.

        Current grade:
            allowed

        Lower grade:
            allowed

        Future grade:
            blocked
        """

        return is_grade_access_allowed(
            student_grade,
            revision_grade
        )

    # ========================================================
    # FIND PREREQUISITE
    # ========================================================

    @staticmethod
    def get_prerequisite(
        topic: str,
        subtopic: str
    ) -> Optional[Dict[str, Any]]:
        """
        Find a prerequisite rule for a topic/subtopic.
        """

        rule = find_prerequisite(
            topic,
            subtopic
        )

        if rule is None:
            return None

        return {
            "topic": rule.topic,
            "subtopic": rule.subtopic,
            "prerequisiteGrade":
                rule.prerequisite_grade,
            "prerequisiteTopic":
                rule.prerequisite_topic,
            "prerequisiteSubtopic":
                rule.prerequisite_subtopic
        }

    # ========================================================
    # BUILD REVISION RECOMMENDATION
    # ========================================================

    @classmethod
    def build_revision_recommendation(
        cls,
        topic: Dict[str, Any],
        student_grade: int,
        prerequisite: Dict[str, Any]
    ) -> Optional[Dict[str, Any]]:
        """
        Build a recommendation to revise a lower-grade
        prerequisite.

        Future grades are never recommended.
        """

        revision_grade = prerequisite.get(
            "prerequisiteGrade"
        )

        if revision_grade is None:
            return None

        revision_grade = int(
            revision_grade
        )

        if not cls.can_recommend_revision(
            student_grade,
            revision_grade
        ):
            return None

        average_score = float(
            topic.get(
                "averageScore",
                0
            )
        )

        topic_name = topic.get(
            "topicName",
            "Unknown Topic"
        )

        prerequisite_topic = prerequisite.get(
            "prerequisiteTopic",
            topic_name
        )

        prerequisite_subtopic = (
            prerequisite.get(
                "prerequisiteSubtopic"
            )
        )

        recommendation = {
            "type":
                determine_recommendation_type(
                    average_score
                ),

            "topicId":
                topic.get(
                    "topicId"
                ),

            "topicName":
                topic_name,

            "averageScore":
                average_score,

            "recommendedGrade":
                revision_grade,

            "revision":
                True,

            "prerequisiteTopic":
                prerequisite_topic,

            "prerequisiteSubtopic":
                prerequisite_subtopic,

            "reason":
                (
                    f"Your performance in "
                    f"{topic_name} is "
                    f"{average_score}%. "
                    f"Reviewing the prerequisite "
                    f"concept from Grade "
                    f"{revision_grade} may help "
                    f"strengthen your understanding."
                )
        }

        return recommendation

    # ========================================================
    # GENERATE PERSONALIZED RECOMMENDATIONS
    # ========================================================

    @classmethod
    def generate_for_student(
        cls,
        student_grade: int,
        weak_topics: List[Dict[str, Any]],
        weak_subtopics: Optional[
            List[Dict[str, Any]]
        ] = None
    ) -> List[Dict[str, Any]]:
        """
        Generate personalized recommendations.

        Logic:
        1. Start with weak-topic recommendations.
        2. Check whether a weak topic has a prerequisite.
        3. If a prerequisite exists and is lower/current grade,
           offer revision.
        4. Never recommend future-grade material.
        """

        weak_subtopics = (
            weak_subtopics or []
        )

        recommendations = []

        # ----------------------------------------------------
        # Basic topic recommendations
        # ----------------------------------------------------

        basic_recommendations = (
            cls.build_basic_recommendations(
                weak_topics,
                student_grade
            )
        )

        recommendations.extend(
            basic_recommendations
        )


        # ----------------------------------------------------
        # Prerequisite / revision recommendations
        # ----------------------------------------------------

        for topic in weak_topics:

            topic_name = topic.get(
                "topicName"
            )

            subtopic_name = topic.get(
                "subtopicName"
            )

            if not topic_name:
                continue

            if not subtopic_name:
                # No subtopic available.
                # Keep normal recommendation.
                continue

            prerequisite = (
                cls.get_prerequisite(
                    topic_name,
                    subtopic_name
                )
            )

            if prerequisite is None:
                continue

            revision_recommendation = (
                cls.build_revision_recommendation(
                    topic,
                    student_grade,
                    prerequisite
                )
            )

            if revision_recommendation:

                recommendations.append(
                    revision_recommendation
                )


        # ----------------------------------------------------
        # Weak subtopic recommendations
        # ----------------------------------------------------

        for subtopic in weak_subtopics:

            average_score = float(
                subtopic.get(
                    "averageScore",
                    0
                )
            )

            if average_score >= 60:
                continue

            recommendations.append({
                "type":
                    determine_recommendation_type(
                        average_score
                    ),

                "topicId":
                    subtopic.get(
                        "topicId"
                    ),

                "subtopicId":
                    subtopic.get(
                        "subtopicId"
                    ),

                "topicName":
                    subtopic.get(
                        "topicName"
                    ),

                "subtopicName":
                    subtopic.get(
                        "subtopicName"
                    ),

                "averageScore":
                    average_score,

                "recommendedGrade":
                    student_grade,

                "revision":
                    False,

                "reason":
                    (
                        f"Additional practice is "
                        f"recommended for "
                        f"{subtopic.get('subtopicName', 'this subtopic')} "
                        f"because the current performance "
                        f"is {average_score}%."
                    )
            })


        # ----------------------------------------------------
        # Remove duplicates
        # ----------------------------------------------------

        return cls.remove_duplicate_recommendations(
            recommendations
        )

    # ========================================================
    # FILTER FUTURE-GRADE RECOMMENDATIONS
    # ========================================================

    @staticmethod
    def filter_invalid_recommendations(
        recommendations: List[Dict[str, Any]],
        student_grade: int
    ) -> List[Dict[str, Any]]:
        """
        Remove recommendations that point to
        a future grade.
        """

        valid = []

        for recommendation in recommendations:

            recommended_grade = recommendation.get(
                "recommendedGrade"
            )

            if recommended_grade is None:
                continue

            try:
                recommended_grade = int(
                    recommended_grade
                )
            except (TypeError, ValueError):
                continue

            if recommended_grade <= student_grade:

                valid.append(
                    recommendation
                )

        return valid

    # ========================================================
    # REMOVE DUPLICATES
    # ========================================================

    @staticmethod
    def remove_duplicate_recommendations(
        recommendations: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Remove duplicate recommendation entries.
        """

        unique = []

        seen = set()

        for recommendation in recommendations:

            key = (
                recommendation.get(
                    "topicId"
                ),

                recommendation.get(
                    "subtopicId"
                ),

                recommendation.get(
                    "recommendedGrade"
                ),

                recommendation.get(
                    "revision",
                    False
                )
            )

            if key in seen:
                continue

            seen.add(
                key
            )

            unique.append(
                recommendation
            )

        return unique

    # ========================================================
    # SORT BY PRIORITY
    # ========================================================

    @staticmethod
    def sort_by_priority(
        recommendations: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Most serious weaknesses first.
        """

        return sorted(
            recommendations,
            key=lambda item:
                float(
                    item.get(
                        "averageScore",
                        100
                    )
                )
        )

    # ========================================================
    # FINAL RECOMMENDATION PIPELINE
    # ========================================================

    @classmethod
    def build_final_recommendations(
        cls,
        student_grade: int,
        weak_topics: List[Dict[str, Any]],
        weak_subtopics: Optional[
            List[Dict[str, Any]]
        ] = None
    ) -> List[Dict[str, Any]]:
        """
        Complete recommendation pipeline.
        """

        recommendations = (
            cls.generate_for_student(
                student_grade=student_grade,
                weak_topics=weak_topics,
                weak_subtopics=weak_subtopics
            )
        )

        recommendations = (
            cls.filter_invalid_recommendations(
                recommendations,
                student_grade
            )
        )

        recommendations = (
            cls.remove_duplicate_recommendations(
                recommendations
            )
        )

        recommendations = (
            cls.sort_by_priority(
                recommendations
            )
        )

        return recommendations


# ============================================================
# SERVICE INSTANCE
# ============================================================

recommendation_engine = RecommendationEngine()