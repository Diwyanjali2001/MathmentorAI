from typing import Any, Dict, Optional

from pydantic import BaseModel, Field


class APIResponse(BaseModel):

    success: bool = True

    message: str = ""

    data: Optional[Any] = None


class ErrorResponse(BaseModel):

    success: bool = False

    error: str


class HealthResponse(BaseModel):

    status: str

    service: str

    environment: str


class GradeAccessRequest(BaseModel):

    student_grade: int = Field(
        ge=6,
        le=11
    )

    requested_grade: int = Field(
        ge=6,
        le=11
    )


class GradeAccessResponse(BaseModel):

    student_grade: int

    requested_grade: int

    allowed: bool

    reason: str