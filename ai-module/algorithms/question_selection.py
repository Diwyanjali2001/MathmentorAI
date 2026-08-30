import random

from typing import Dict, List


ALLOWED_DIFFICULTIES = {
    "EASY",
    "MEDIUM",
    "HARD"
}


def _normalise_difficulty(
    difficulty: str | None
) -> str:

    if not difficulty:
        return "MEDIUM"

    value = difficulty.upper()

    if value not in ALLOWED_DIFFICULTIES:
        return "MEDIUM"

    return value


def filter_questions_by_grade(
    questions: List[Dict],
    student_grade: int
) -> List[Dict]:
    """
    A student can access only questions
    belonging to their current or lower grades.
    """

    return [
        question
        for question in questions
        if int(
            question.get(
                "grade",
                0
            )
        ) <= student_grade
    ]


def filter_questions_by_topic(
    questions: List[Dict],
    topic_id: int | None = None,
    subtopic_id: int | None = None
) -> List[Dict]:

    result = questions

    if topic_id is not None:

        result = [
            question
            for question in result
            if question.get(
                "topicId"
            ) == topic_id
        ]

    if subtopic_id is not None:

        result = [
            question
            for question in result
            if question.get(
                "subtopicId"
            ) == subtopic_id
        ]

    return result


def filter_questions_by_difficulty(
    questions: List[Dict],
    difficulty: str | None
) -> List[Dict]:

    if not difficulty:
        return questions

    difficulty = _normalise_difficulty(
        difficulty
    )

    return [
        question
        for question in questions
        if _normalise_difficulty(
            question.get("difficulty")
        ) == difficulty
    ]


def select_questions(
    questions: List[Dict],
    count: int,
    student_grade: int,
    topic_id: int | None = None,
    subtopic_id: int | None = None,
    difficulty: str | None = None,
    weak_topic_ids: List[int] | None = None
) -> List[Dict]:
    """
    Select questions while respecting:

    - student grade access
    - topic/subtopic
    - difficulty
    - weak topics

    No future-grade question can be selected.
    """

    if count <= 0:
        return []

    weak_topic_ids = weak_topic_ids or []

    candidates = filter_questions_by_grade(
        questions,
        student_grade
    )

    candidates = filter_questions_by_topic(
        candidates,
        topic_id,
        subtopic_id
    )

    candidates = filter_questions_by_difficulty(
        candidates,
        difficulty
    )

    # Prefer weak topics
    if weak_topic_ids:

        weak_candidates = [
            question
            for question in candidates
            if question.get(
                "topicId"
            ) in weak_topic_ids
        ]

        other_candidates = [
            question
            for question in candidates
            if question.get(
                "topicId"
            ) not in weak_topic_ids
        ]

        candidates = (
            weak_candidates
            + other_candidates
        )

    random.shuffle(candidates)

    return candidates[:count]


def select_mixed_questions(
    questions: List[Dict],
    count: int,
    student_grade: int,
    weak_topic_ids: List[int] | None = None
) -> List[Dict]:
    """
    Generate a mixed quiz.

    Questions are selected only from the
    student's current grade or lower grades.
    """

    return select_questions(
        questions=questions,
        count=count,
        student_grade=student_grade,
        weak_topic_ids=weak_topic_ids
    )