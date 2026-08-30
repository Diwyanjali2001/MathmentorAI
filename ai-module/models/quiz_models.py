from typing import List, Optional

from pydantic import BaseModel, Field


class QuizQuestion(BaseModel):

    question_id: int

    quiz_id: Optional[int] = None

    topic_id: Optional[int] = None

    subtopic_id: Optional[int] = None

    grade: int = Field(
        ge=6,
        le=11
    )

    question_text: str

    option_a: Optional[str] = None

    option_b: Optional[str] = None

    option_c: Optional[str] = None

    option_d: Optional[str] = None

    correct_answer: Optional[str] = None

    explanation: Optional[str] = None

    difficulty: Optional[str] = None

    marks: int = 1


class QuizAnswer(BaseModel):

    question_id: int

    selected_answer: str


class QuizAttempt(BaseModel):

    attempt_id: Optional[int] = None

    user_id: int

    quiz_id: Optional[int] = None

    quiz_type: str

    grade: int = Field(
        ge=6,
        le=11
    )

    score: float = Field(
        ge=0,
        le=100
    )

    answers: List[QuizAnswer] = Field(
        default_factory=list
    )


class MixedQuizRequest(BaseModel):

    user_id: int

    grade: int = Field(
        ge=6,
        le=11
    )

    question_count: int = Field(
        default=10,
        ge=1,
        le=30
    )

    language: str = "en"


class MixedQuizResponse(BaseModel):

    title: str

    grade: int

    question_count: int

    questions: List[QuizQuestion] = Field(
        default_factory=list
    )