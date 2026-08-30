from typing import Optional

from pydantic import BaseModel, Field


class StudentProfile(BaseModel):

    user_id: int

    grade: int = Field(
        ge=6,
        le=11
    )

    language: str = "en"

    name: Optional[str] = None


class StudentPerformance(BaseModel):

    user_id: int

    quiz_id: Optional[int] = None

    topic_id: Optional[int] = None

    subtopic_id: Optional[int] = None

    score: float = Field(
        ge=0,
        le=100
    )