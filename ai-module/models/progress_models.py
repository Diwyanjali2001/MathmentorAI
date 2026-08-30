from typing import List, Optional

from pydantic import BaseModel, Field


class TopicProgress(BaseModel):

    topic_id: int

    topic_name: Optional[str] = None

    average_score: float = Field(
        ge=0,
        le=100
    )

    attempts: int = 0

    completed: bool = False


class SubtopicProgress(BaseModel):

    subtopic_id: int

    subtopic_name: Optional[str] = None

    topic_id: Optional[int] = None

    average_score: float = Field(
        ge=0,
        le=100
    )

    attempts: int = 0

    completed: bool = False


class StudentProgress(BaseModel):

    user_id: int

    grade: int = Field(
        ge=6,
        le=11
    )

    overall_progress: float = Field(
        ge=0,
        le=100
    )

    average_score: float = Field(
        ge=0,
        le=100
    )

    completed_lessons: int = 0

    total_lessons: int = 0

    completed_quizzes: int = 0

    total_quizzes: int = 0

    topic_progress: List[TopicProgress] = Field(
        default_factory=list
    )

    subtopic_progress: List[SubtopicProgress] = Field(
        default_factory=list
    )