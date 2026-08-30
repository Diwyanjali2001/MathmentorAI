import pytest


@pytest.fixture
def sample_quiz_answers():
    return [
        {
            "questionId": "alg-g9-q001",
            "topicId": "algebra",
            "subtopicId": "variables",
            "correct": True
        },
        {
            "questionId": "alg-g9-q002",
            "topicId": "algebra",
            "subtopicId": "variables",
            "correct": False
        },
        {
            "questionId": "alg-g9-q003",
            "topicId": "algebra",
            "subtopicId": "expressions",
            "correct": False
        },
        {
            "questionId": "alg-g9-q004",
            "topicId": "algebra",
            "subtopicId": "expressions",
            "correct": False
        }
    ]


@pytest.fixture
def sample_questions():
    return [
        {
            "questionId": "q1",
            "grade": 9,
            "topicId": "algebra",
            "subtopicId": "variables",
            "difficulty": "EASY",
            "marks": 1
        },
        {
            "questionId": "q2",
            "grade": 9,
            "topicId": "algebra",
            "subtopicId": "variables",
            "difficulty": "MEDIUM",
            "marks": 1
        },
        {
            "questionId": "q3",
            "grade": 8,
            "topicId": "algebra",
            "subtopicId": "expressions",
            "difficulty": "EASY",
            "marks": 1
        }
    ]


@pytest.fixture
def sample_student():
    return {
        "studentId": "student-001",
        "grade": 9,
        "language": "en",
        "topicId": "algebra"
    }