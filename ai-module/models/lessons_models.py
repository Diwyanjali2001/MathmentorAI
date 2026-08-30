from typing import List, Optional

from pydantic import BaseModel, Field


class LessonExample(BaseModel):

    example_number: int

    question: str

    steps: List[str] = Field(
        default_factory=list
    )

    answer: Optional[str] = None


class LessonSubtopic(BaseModel):

    subtopic_id: str

    title: str

    explanation: str

    examples: List[LessonExample] = Field(
        default_factory=list
    )

    common_mistakes: List[str] = Field(
        default_factory=list
    )


class LessonSlide(BaseModel):

    slide_number: int

    slide_type: str

    title: str

    content: Optional[str] = None

    subtopic_id: Optional[str] = None

    examples: List[LessonExample] = Field(
        default_factory=list
    )


class LessonContent(BaseModel):

    lesson_id: str

    grade: int = Field(
        ge=6,
        le=11
    )

    subject: str

    topic: str

    lesson_title: str

    language: str = "en"

    slides: List[LessonSlide] = Field(
        default_factory=list
    )

    subtopics: List[LessonSubtopic] = Field(
        default_factory=list
    )