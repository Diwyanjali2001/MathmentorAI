from typing import List, Optional

from pydantic import BaseModel, Field


class AIQuestionRequest(BaseModel):

    user_id: int

    grade: int = Field(
        ge=6,
        le=11
    )

    question: str

    language: str = "en"

    topic_id: Optional[int] = None

    subtopic_id: Optional[int] = None


class AIResponse(BaseModel):

    user_id: int

    language: str

    answer: str

    topic: Optional[str] = None

    confidence: float = Field(
        ge=0,
        le=1
    )


class WrongAnswerRequest(BaseModel):

    user_id: int

    grade: int = Field(
        ge=6,
        le=11
    )

    question: str

    student_answer: str

    correct_answer: str

    language: str = "en"

    topic_id: Optional[int] = None

    subtopic_id: Optional[int] = None


class StepExplanation(BaseModel):

    step_number: int

    explanation: str


class StepExplanationResponse(BaseModel):

    question: str

    language: str

    steps: List[StepExplanation] = Field(
        default_factory=list
    )

    final_answer: Optional[str] = None


class WeakTopicResult(BaseModel):

    topic_id: int

    topic_name: Optional[str] = None

    average_score: float

    level: str

    reason: str

    recommended_grade: Optional[int] = None


class WeaknessAnalysisResponse(BaseModel):

    user_id: int

    grade: int

    weak_topics: List[WeakTopicResult] = Field(
        default_factory=list
    )


class Recommendation(BaseModel):

    recommendation_type: str

    title: str

    description: str

    grade: int

    topic_id: Optional[int] = None

    subtopic_id: Optional[int] = None

    lesson_id: Optional[str] = None


class RecommendationResponse(BaseModel):

    user_id: int

    recommendations: List[Recommendation] = Field(
        default_factory=list
    )