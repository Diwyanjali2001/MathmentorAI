from typing import Any, Dict, List, Optional

from algorithms.score_classifier import classify_score
from algorithms.weakness_algorithm import calculate_average_score


class QuizAnalyzer:
    """
    Analyze quiz attempts and submitted answers.

    Responsibilities:
    - Calculate quiz score
    - Classify performance
    - Analyze correct / incorrect answers
    - Analyze topic performance
    - Analyze subtopic performance
    - Identify wrong answers
    - Build a complete quiz report
    """

    # ========================================================
    # CALCULATE QUIZ SCORE
    # ========================================================

    @staticmethod
    def calculate_score(
        correct_answers: int,
        total_questions: int
    ) -> float:
        """
        Calculate percentage score.

        Example:
            8 / 10 = 80.0
        """

        if total_questions <= 0:
            return 0.0

        if correct_answers < 0:
            raise ValueError(
                "Correct answer count cannot be negative."
            )

        if correct_answers > total_questions:
            raise ValueError(
                "Correct answers cannot exceed total questions."
            )

        score = (
            correct_answers
            / total_questions
        ) * 100

        return round(score, 2)

    # ========================================================
    # ANALYZE ANSWERS
    # ========================================================

    @staticmethod
    def analyze_answers(
        answers: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Analyze submitted answers.

        Expected format:

        [
            {
                "questionId": 1,
                "selectedAnswer": "B",
                "correctAnswer": "B"
            }
        ]
        """

        if not isinstance(answers, list):
            raise ValueError(
                "Answers must be a list."
            )

        total_questions = len(
            answers
        )

        correct_answers = 0
        incorrect_answers = 0

        answer_results = []

        for answer in answers:

            selected = str(
                answer.get(
                    "selectedAnswer",
                    ""
                )
            ).strip().upper()

            correct = str(
                answer.get(
                    "correctAnswer",
                    ""
                )
            ).strip().upper()

            is_correct = (
                selected == correct
                and correct != ""
            )

            if is_correct:
                correct_answers += 1
            else:
                incorrect_answers += 1

            answer_results.append(
                {
                    "questionId":
                        answer.get(
                            "questionId"
                        ),

                    "selectedAnswer":
                        selected,

                    "correctAnswer":
                        correct,

                    "correct":
                        is_correct
                }
            )

        score = QuizAnalyzer.calculate_score(
            correct_answers,
            total_questions
        )

        return {
            "totalQuestions":
                total_questions,

            "correctAnswers":
                correct_answers,

            "incorrectAnswers":
                incorrect_answers,

            "score":
                score,

            "performanceLevel":
                classify_score(
                    score
                ),

            "answers":
                answer_results
        }

    # ========================================================
    # ANALYZE COMPLETE QUIZ
    # ========================================================

    @classmethod
    def analyze_quiz(
        cls,
        quiz_id: Optional[int],
        user_id: int,
        answers: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Complete quiz-level analysis.
        """

        answer_analysis = (
            cls.analyze_answers(
                answers
            )
        )

        return {
            "quizId":
                quiz_id,

            "userId":
                user_id,

            **answer_analysis
        }

    # ========================================================
    # ANALYZE TOPIC PERFORMANCE
    # ========================================================

    @staticmethod
    def analyze_topic_performance(
        answers: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Group answers by topic.

        Each correct answer contributes 100.
        Each incorrect answer contributes 0.

        Therefore the average becomes the
        topic percentage.
        """

        grouped_topics: Dict[
            Any,
            Dict[str, Any]
        ] = {}

        for answer in answers:

            topic_id = answer.get(
                "topicId"
            )

            if topic_id is None:
                continue

            topic_name = answer.get(
                "topicName",
                f"Topic {topic_id}"
            )

            if topic_id not in grouped_topics:

                grouped_topics[
                    topic_id
                ] = {
                    "topicId":
                        topic_id,

                    "topicName":
                        topic_name,

                    "scores": [],

                    "totalQuestions":
                        0,

                    "correctAnswers":
                        0
                }

            selected = str(
                answer.get(
                    "selectedAnswer",
                    ""
                )
            ).strip().upper()

            correct = str(
                answer.get(
                    "correctAnswer",
                    ""
                )
            ).strip().upper()

            is_correct = (
                selected == correct
                and correct != ""
            )

            grouped_topics[
                topic_id
            ][
                "totalQuestions"
            ] += 1

            if is_correct:

                grouped_topics[
                    topic_id
                ][
                    "correctAnswers"
                ] += 1

                grouped_topics[
                    topic_id
                ][
                    "scores"
                ].append(
                    100.0
                )

            else:

                grouped_topics[
                    topic_id
                ][
                    "scores"
                ].append(
                    0.0
                )

        results = []

        for topic in grouped_topics.values():

            average_score = (
                calculate_average_score(
                    topic["scores"]
                )
            )

            results.append(
                {
                    "topicId":
                        topic["topicId"],

                    "topicName":
                        topic["topicName"],

                    "totalQuestions":
                        topic["totalQuestions"],

                    "correctAnswers":
                        topic["correctAnswers"],

                    "averageScore":
                        average_score,

                    "performanceLevel":
                        classify_score(
                            average_score
                        ),

                    "weak":
                        average_score < 60
                }
            )

        results.sort(
            key=lambda item:
            item["averageScore"]
        )

        return results

    # ========================================================
    # ANALYZE SUBTOPIC PERFORMANCE
    # ========================================================

    @staticmethod
    def analyze_subtopic_performance(
        answers: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Group answers by subtopic.
        """

        grouped: Dict[
            Any,
            Dict[str, Any]
        ] = {}

        for answer in answers:

            subtopic_id = answer.get(
                "subtopicId"
            )

            if subtopic_id is None:
                continue

            subtopic_name = answer.get(
                "subtopicName",
                f"Subtopic {subtopic_id}"
            )

            topic_id = answer.get(
                "topicId"
            )

            topic_name = answer.get(
                "topicName"
            )

            if subtopic_id not in grouped:

                grouped[
                    subtopic_id
                ] = {
                    "subtopicId":
                        subtopic_id,

                    "subtopicName":
                        subtopic_name,

                    "topicId":
                        topic_id,

                    "topicName":
                        topic_name,

                    "scores": [],

                    "totalQuestions":
                        0,

                    "correctAnswers":
                        0
                }

            selected = str(
                answer.get(
                    "selectedAnswer",
                    ""
                )
            ).strip().upper()

            correct = str(
                answer.get(
                    "correctAnswer",
                    ""
                )
            ).strip().upper()

            is_correct = (
                selected == correct
                and correct != ""
            )

            grouped[
                subtopic_id
            ][
                "totalQuestions"
            ] += 1

            if is_correct:

                grouped[
                    subtopic_id
                ][
                    "correctAnswers"
                ] += 1

                grouped[
                    subtopic_id
                ][
                    "scores"
                ].append(
                    100.0
                )

            else:

                grouped[
                    subtopic_id
                ][
                    "scores"
                ].append(
                    0.0
                )

        results = []

        for subtopic in grouped.values():

            average_score = (
                calculate_average_score(
                    subtopic["scores"]
                )
            )

            results.append(
                {
                    "subtopicId":
                        subtopic["subtopicId"],

                    "subtopicName":
                        subtopic["subtopicName"],

                    "topicId":
                        subtopic["topicId"],

                    "topicName":
                        subtopic["topicName"],

                    "totalQuestions":
                        subtopic["totalQuestions"],

                    "correctAnswers":
                        subtopic["correctAnswers"],

                    "averageScore":
                        average_score,

                    "performanceLevel":
                        classify_score(
                            average_score
                        ),

                    "weak":
                        average_score < 60
                }
            )

        results.sort(
            key=lambda item:
            item["averageScore"]
        )

        return results

    # ========================================================
    # GET WRONG ANSWERS
    # ========================================================

    @staticmethod
    def get_wrong_answers(
        answers: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Return only incorrectly answered questions.
        """

        wrong_answers = []

        for answer in answers:

            selected = str(
                answer.get(
                    "selectedAnswer",
                    ""
                )
            ).strip().upper()

            correct = str(
                answer.get(
                    "correctAnswer",
                    ""
                )
            ).strip().upper()

            if (
                selected != correct
                or correct == ""
            ):

                wrong_answers.append(
                    {
                        "questionId":
                            answer.get(
                                "questionId"
                            ),

                        "questionText":
                            answer.get(
                                "questionText"
                            ),

                        "studentAnswer":
                            selected,

                        "correctAnswer":
                            correct,

                        "topicId":
                            answer.get(
                                "topicId"
                            ),

                        "topicName":
                            answer.get(
                                "topicName"
                            ),

                        "subtopicId":
                            answer.get(
                                "subtopicId"
                            ),

                        "subtopicName":
                            answer.get(
                                "subtopicName"
                            )
                    }
                )

        return wrong_answers

    # ========================================================
    # GET CORRECT ANSWERS
    # ========================================================

    @staticmethod
    def get_correct_answers(
        answers: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:
        """
        Return only correctly answered questions.
        """

        correct_answers = []

        for answer in answers:

            selected = str(
                answer.get(
                    "selectedAnswer",
                    ""
                )
            ).strip().upper()

            correct = str(
                answer.get(
                    "correctAnswer",
                    ""
                )
            ).strip().upper()

            if (
                selected == correct
                and correct != ""
            ):

                correct_answers.append(
                    answer
                )

        return correct_answers

    # ========================================================
    # GET WEAK TOPICS FROM QUIZ
    # ========================================================

    @classmethod
    def get_weak_topics(
        cls,
        answers: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:

        topic_results = (
            cls.analyze_topic_performance(
                answers
            )
        )

        return [
            topic
            for topic in topic_results
            if topic.get(
                "averageScore",
                0
            ) < 60
        ]

    # ========================================================
    # GET WEAK SUBTOPICS FROM QUIZ
    # ========================================================

    @classmethod
    def get_weak_subtopics(
        cls,
        answers: List[Dict[str, Any]]
    ) -> List[Dict[str, Any]]:

        subtopic_results = (
            cls.analyze_subtopic_performance(
                answers
            )
        )

        return [
            subtopic
            for subtopic in subtopic_results
            if subtopic.get(
                "averageScore",
                0
            ) < 60
        ]

    # ========================================================
    # BUILD COMPLETE QUIZ REPORT
    # ========================================================

    @classmethod
    def build_quiz_report(
        cls,
        quiz_id: Optional[int],
        user_id: int,
        answers: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Build complete AI analysis for one quiz attempt.
        """

        overall = cls.analyze_quiz(
            quiz_id=quiz_id,
            user_id=user_id,
            answers=answers
        )

        topic_results = (
            cls.analyze_topic_performance(
                answers
            )
        )

        subtopic_results = (
            cls.analyze_subtopic_performance(
                answers
            )
        )

        wrong_answers = (
            cls.get_wrong_answers(
                answers
            )
        )

        correct_answers = (
            cls.get_correct_answers(
                answers
            )
        )

        weak_topics = (
            cls.get_weak_topics(
                answers
            )
        )

        weak_subtopics = (
            cls.get_weak_subtopics(
                answers
            )
        )

        return {
            "quizId":
                quiz_id,

            "userId":
                user_id,

            "overall":
                overall,

            "topics":
                topic_results,

            "subtopics":
                subtopic_results,

            "wrongAnswers":
                wrong_answers,

            "correctAnswers":
                correct_answers,

            "weakTopics":
                weak_topics,

            "weakSubtopics":
                weak_subtopics
        }


# ============================================================
# SERVICE INSTANCE
# ============================================================

quiz_analyzer = QuizAnalyzer()