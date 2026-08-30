from typing import Any, Dict, List, Optional

from algorithms.score_classifier import classify_score

from services.solution_generator import generate_solution


# ============================================================
# LANGUAGE TEXT
# ============================================================

TEXT = {
    "en": {
        "lesson_intro": "According to this lesson,",
        "question_intro": "For this question:",
        "example_intro": "Here is the related lesson example:",
        "steps_intro": "Let's look at the steps:",
        "correct_answer": "Correct answer:",
        "reason": "Explanation:",
        "not_found": (
            "I could not find a specific explanation in the "
            "selected lesson. Let's work through the problem "
            "step by step."
        ),
        "encouragement": (
            "Keep practicing. You are improving step by step."
        ),
        "solver_error": (
            "I could not solve this question automatically. "
            "Let's review the question step by step."
        ),
    },
    "si": {
        "lesson_intro": "මෙම පාඩමේ අන්තර්ගතයට අනුව,",
        "question_intro": "මෙම ප්‍රශ්නය සඳහා:",
        "example_intro": "මෙයට අදාළ පාඩම් උදාහරණය:",
        "steps_intro": "අපි පියවර බලමු:",
        "correct_answer": "නිවැරදි පිළිතුර:",
        "reason": "පැහැදිලි කිරීම:",
        "not_found": (
            "තෝරාගත් පාඩමේ නිශ්චිත පැහැදිලි කිරීමක් "
            "සොයාගත නොහැකි විය. අපි මෙම ගැටලුව "
            "පියවරෙන් පියවර විසඳමු."
        ),
        "encouragement": (
            "දිගටම පුහුණු වන්න. ඔබ පියවරෙන් පියවර "
            "වැඩිදියුණු වෙමින් සිටී."
        ),
        "solver_error": (
            "මෙම ප්‍රශ්නය ස්වයංක්‍රීයව විසඳීමට "
            "නොහැකි විය. අපි ප්‍රශ්නය පියවරෙන් "
            "පියවර සලකා බලමු."
        ),
    },
}


# ============================================================
# LANGUAGE
# ============================================================

def _normalize_language(language: str) -> str:

    if not language:
        return "en"

    value = (
        str(language)
        .strip()
        .lower()
    )

    if value in {
        "si",
        "sinhala",
        "sin",
    }:
        return "si"

    return "en"


# ============================================================
# SAFE TEXT
# ============================================================

def _safe_text(value: Any) -> str:

    if value is None:
        return ""

    return str(value).strip()


# ============================================================
# NORMALIZE LESSON CONTENT
# ============================================================

def _normalize_lesson_content(
    lesson_content: Any,
    topic: Optional[str] = None,
    subtopic: Optional[str] = None,
) -> Optional[Dict[str, Any]]:

    if isinstance(
        lesson_content,
        dict
    ):
        return lesson_content

    if (
        isinstance(
            lesson_content,
            str
        )
        and lesson_content.strip()
    ):

        return {
            "topic": topic,
            "subtopic": subtopic,
            "slides": [
                {
                    "slideNumber": 1,
                    "slideType": "lesson_content",
                    "title": (
                        subtopic
                        or topic
                        or "Lesson Content"
                    ),
                    "content":
                        lesson_content.strip(),
                }
            ],
        }

    return None


# ============================================================
# TOKENIZATION
# ============================================================

def _question_words(
    question: str
) -> set[str]:

    stop_words = {
        "what",
        "which",
        "where",
        "when",
        "why",
        "how",
        "the",
        "and",
        "are",
        "is",
        "in",
        "of",
        "to",
        "a",
        "an",
        "for",
        "on",
        "with",
        "does",
        "do",
        "can",
        "could",
        "would",
        "please",
    }

    words = {
        word.lower().strip(
            ".,!?;:()[]{}'\""
        )
        for word in str(question).split()
        if len(
            word.strip(
                ".,!?;:()[]{}'\""
            )
        ) > 2
    }

    return words - stop_words


# ============================================================
# SEARCH SLIDES
# ============================================================

def _find_relevant_slide(
    question: str,
    slides: List[Dict[str, Any]],
    subtopic_id: Optional[str] = None,
) -> Optional[Dict[str, Any]]:

    if (
        not question
        or not slides
    ):
        return None

    words = _question_words(
        question
    )

    if not words:

        words = {
            str(question)
            .lower()
            .strip()
        }

    # --------------------------------------------------------
    # Restrict to requested subtopic
    # --------------------------------------------------------

    candidate_slides = []

    if subtopic_id:

        candidate_slides = [
            slide
            for slide in slides
            if (
                isinstance(
                    slide,
                    dict
                )
                and str(
                    slide.get(
                        "subtopicId",
                        ""
                    )
                )
                .strip()
                .lower()
                ==
                str(
                    subtopic_id
                )
                .strip()
                .lower()
            )
        ]

    if not candidate_slides:

        candidate_slides = [
            slide
            for slide in slides
            if isinstance(
                slide,
                dict
            )
        ]

    # --------------------------------------------------------
    # Slide type priority
    # --------------------------------------------------------

    type_priority = {
        "example": 4,
        "concept": 3,
        "practice": 2,
        "activity": 2,
        "review": 1,
        "section": 0,
        "objectives": -1,
        "title": -2,
        "summary": -1,
    }

    best_slide = None

    best_score = float(
        "-inf"
    )

    for slide in candidate_slides:

        title = _safe_text(
            slide.get("title")
        )

        content = _safe_text(
            slide.get("content")
        )

        slide_question = _safe_text(
            slide.get("question")
        )

        slide_answer = _safe_text(
            slide.get("answer")
        )

        steps = slide.get(
            "steps",
            []
        )

        if not isinstance(
            steps,
            list
        ):
            steps = []

        searchable = " ".join(
            [
                title,
                content,
                slide_question,
                slide_answer,
                *[
                    _safe_text(step)
                    for step in steps
                ],
            ]
        ).lower()

        score = 0.0

        # ----------------------------------------------------
        # Exact phrase
        # ----------------------------------------------------

        question_clean = (
            _safe_text(
                question
            )
            .lower()
            .strip(
                ".,!?;:()[]{}'\""
            )
        )

        if (
            question_clean
            and question_clean
            in searchable
        ):
            score += 50

        # ----------------------------------------------------
        # Word overlap
        # ----------------------------------------------------

        for word in words:

            if word in searchable:

                score += 5

        # ----------------------------------------------------
        # Exact slide question
        # ----------------------------------------------------

        slide_question_clean = (
            slide_question
            .lower()
            .strip(
                ".,!?;:()[]{}'\""
            )
        )

        if (
            slide_question_clean
            and
            question_clean
            ==
            slide_question_clean
        ):
            score += 100

        score += type_priority.get(
            str(
                slide.get(
                    "slideType",
                    ""
                )
            ).lower(),
            0
        )

        if score > best_score:

            best_score = score

            best_slide = slide

    return best_slide


# ============================================================
# EXAMPLES
# ============================================================

def _extract_examples(
    slide: Optional[
        Dict[str, Any]
    ]
) -> List[Dict[str, Any]]:

    if not slide:
        return []

    examples = slide.get(
        "examples",
        []
    )

    if not isinstance(
        examples,
        list
    ):
        return []

    return [
        example
        for example in examples
        if isinstance(
            example,
            dict
        )
    ]


# ============================================================
# FORMAT EXAMPLE
# ============================================================

def _format_example(
    example: Dict[str, Any],
    language: str
) -> str:

    question = _safe_text(
        example.get(
            "question"
        )
    )

    answer = _safe_text(
        example.get(
            "answer"
        )
    )

    steps = example.get(
        "steps",
        []
    )

    if not isinstance(
        steps,
        list
    ):
        steps = []

    # --------------------------------------------------------
    # Sinhala
    # --------------------------------------------------------

    if language == "si":

        parts = []

        if question:

            parts.append(
                f"ප්‍රශ්නය: {question}"
            )

        if steps:

            parts.append(
                "පියවර:\n"
                +
                "\n".join(
                    f"{index}. {step}"
                    for index, step
                    in enumerate(
                        steps,
                        start=1
                    )
                )
            )

        if answer:

            parts.append(
                f"පිළිතුර: {answer}"
            )

        return "\n\n".join(
            parts
        )

    # --------------------------------------------------------
    # English
    # --------------------------------------------------------

    parts = []

    if question:

        parts.append(
            f"Question: {question}"
        )

    if steps:

        parts.append(
            "Steps:\n"
            +
            "\n".join(
                f"{index}. {step}"
                for index, step
                in enumerate(
                    steps,
                    start=1
                )
            )
        )

    if answer:

        parts.append(
            f"Answer: {answer}"
        )

    return "\n\n".join(
        parts
    )


# ============================================================
# QUESTION DATA
# ============================================================

def _generate_from_question_data(
    question_data: Optional[
        Dict[str, Any]
    ],
    language: str,
) -> Optional[str]:

    if not isinstance(
        question_data,
        dict
    ):
        return None

    question_text = _safe_text(
        question_data.get(
            "questionText"
        )
    )

    explanation = _safe_text(
        question_data.get(
            "explanation"
        )
    )

    correct_answer = _safe_text(
        question_data.get(
            "correctAnswer"
        )
    )

    if not (
        question_text
        or explanation
        or correct_answer
    ):
        return None

    labels = TEXT[
        language
    ]

    parts: List[str] = []

    if question_text:

        parts.append(
            f"{labels['question_intro']}\n\n"
            f"{question_text}"
        )

    if correct_answer:

        parts.append(
            f"{labels['correct_answer']} "
            f"{correct_answer}"
        )

    if explanation:

        parts.append(
            f"{labels['reason']} "
            f"{explanation}"
        )

    if not parts:
        return None

    return "\n\n".join(
        parts
    )


# ============================================================
# GENERATE FROM SLIDE
# ============================================================

def _generate_from_slide(
    question: str,
    lesson_content: Dict[str, Any],
    language: str,
    subtopic_id: Optional[str] = None,
) -> Optional[str]:

    slides = lesson_content.get(
        "slides",
        []
    )

    if not isinstance(
        slides,
        list
    ):
        return None

    slide = _find_relevant_slide(
        question=question,
        slides=slides,
        subtopic_id=subtopic_id,
    )

    if not slide:
        return None

    labels = TEXT[
        language
    ]

    title = _safe_text(
        slide.get(
            "title"
        )
    )

    content = _safe_text(
        slide.get(
            "content"
        )
    )

    slide_question = _safe_text(
        slide.get(
            "question"
        )
    )

    slide_answer = _safe_text(
        slide.get(
            "answer"
        )
    )

    steps = slide.get(
        "steps",
        []
    )

    if not isinstance(
        steps,
        list
    ):
        steps = []

    parts: List[str] = []

    if title:

        parts.append(
            title
        )

    if content:

        parts.append(
            content
        )

    if slide_question:

        parts.append(
            (
                f"Question: {slide_question}"
                if language == "en"
                else
                f"ප්‍රශ්නය: {slide_question}"
            )
        )

    if steps:

        if language == "en":

            step_text = (
                "Steps:\n"
                +
                "\n".join(
                    f"{index}. {step}"
                    for index, step
                    in enumerate(
                        steps,
                        start=1
                    )
                )
            )

        else:

            step_text = (
                "පියවර:\n"
                +
                "\n".join(
                    f"{index}. {step}"
                    for index, step
                    in enumerate(
                        steps,
                        start=1
                    )
                )
            )

        parts.append(
            step_text
        )

    if slide_answer:

        parts.append(
            (
                f"Answer: {slide_answer}"
                if language == "en"
                else
                f"පිළිතුර: {slide_answer}"
            )
        )

    examples = _extract_examples(
        slide
    )

    if examples:

        parts.append(
            labels[
                "example_intro"
            ]
        )

        parts.append(
            _format_example(
                examples[0],
                language
            )
        )

    if not parts:
        return None

    return (
        f"{labels['lesson_intro']}\n\n"
        +
        "\n\n".join(
            parts
        )
    )


# ============================================================
# FORMAT SOLUTION STEPS
# ============================================================

def _format_solution_response(
    solution: Dict[str, Any],
    language: str
) -> Optional[str]:

    if not isinstance(
        solution,
        dict
    ):
        return None

    if not solution.get(
        "supported",
        False
    ):
        return None

    steps = solution.get(
        "steps",
        []
    )

    if not isinstance(
        steps,
        list
    ):
        steps = []

    final_answer = solution.get(
        "finalAnswer"
    )

    if final_answer is None:

        final_answer = solution.get(
            "answer"
        )

    parts: List[str] = []

    # --------------------------------------------------------
    # Introduction
    # --------------------------------------------------------

    if language == "en":

        parts.append(
            "Let's solve it step by step."
        )

    else:

        parts.append(
            "අපි මෙය පියවරෙන් පියවර විසඳමු."
        )

    # --------------------------------------------------------
    # Steps
    # --------------------------------------------------------

    valid_steps = []

    for step in steps:

        if step is None:
            continue

        step_text = _safe_text(
            step
        )

        if step_text:

            valid_steps.append(
                step_text
            )

    if valid_steps:

        if language == "en":

            parts.append(
                "Steps:\n"
                +
                "\n".join(
                    f"{index}. {step}"
                    for index, step
                    in enumerate(
                        valid_steps,
                        start=1
                    )
                )
            )

        else:

            parts.append(
                "පියවර:\n"
                +
                "\n".join(
                    f"{index}. {step}"
                    for index, step
                    in enumerate(
                        valid_steps,
                        start=1
                    )
                )
            )

    # --------------------------------------------------------
    # Final answer
    # --------------------------------------------------------

    if final_answer is not None:

        answer_text = _safe_text(
            final_answer
        )

        if answer_text:

            if language == "en":

                parts.append(
                    f"Answer: {answer_text}"
                )

            else:

                parts.append(
                    f"පිළිතුර: {answer_text}"
                )

    if len(parts) <= 1:
        return None

    return "\n\n".join(
        parts
    )


# ============================================================
# LOCAL MATHEMATICAL SOLVER
# ============================================================

def _generate_local_solution(
    question: str,
    language: str,
    context: Dict[str, Any],
) -> Optional[str]:

    try:

        solution = generate_solution(
            question=question,
            language=language,
            context=context,
        )

        if not isinstance(
            solution,
            dict
        ):
            return None

        # ----------------------------------------------------
        # Supported mathematical solution
        # ----------------------------------------------------

        if solution.get(
            "supported",
            False
        ):

            formatted = (
                _format_solution_response(
                    solution,
                    language
                )
            )

            if formatted:

                return formatted

        # ----------------------------------------------------
        # SymPy unavailable
        # ----------------------------------------------------

        if (
            solution.get(
                "reason"
            )
            ==
            "SYMPY_NOT_INSTALLED"
        ):

            return None

    except Exception:
        return None

    return None


# ============================================================
# GENERATE FINAL DATA-DRIVEN EXPLANATION
# ============================================================

def generate_explanation(
    question: str,
    language: str = "en",
    context: Optional[
        Dict[str, Any]
    ] = None
) -> str:
    """
    Generate a tutor explanation.

    Priority:

        1. Exact question data
        2. Related lesson content
        3. Local mathematical solver
        4. Fallback guidance
    """

    # --------------------------------------------------------
    # Validate question
    # --------------------------------------------------------

    if (
        not question
        or not question.strip()
    ):

        raise ValueError(
            "Question cannot be empty."
        )

    # --------------------------------------------------------
    # Normalize language
    # --------------------------------------------------------

    language = _normalize_language(
        language
    )

    # --------------------------------------------------------
    # Normalize context
    # --------------------------------------------------------

    context = (
        context
        if isinstance(
            context,
            dict
        )
        else {}
    )

    question_data = context.get(
        "questionData"
    )

    lesson_content = context.get(
        "lessonContent"
    )

    subtopic_id = context.get(
        "subtopicId"
    )

    # ========================================================
    # 1. QUESTION DATA
    # ========================================================

    question_part = (
        _generate_from_question_data(
            question_data=question_data,
            language=language,
        )
    )

    # ========================================================
    # 2. LESSON DATA
    # ========================================================

    normalized_lesson = (
        _normalize_lesson_content(
            lesson_content,
            topic=context.get(
                "topic"
            ),
            subtopic=context.get(
                "subtopic"
            ),
        )
    )

    lesson_part = None

    if normalized_lesson:

        lesson_part = (
            _generate_from_slide(
                question=question,
                lesson_content=normalized_lesson,
                language=language,
                subtopic_id=subtopic_id,
            )
        )

    # ========================================================
    # Return question + lesson explanation
    # ========================================================

    if (
        question_part
        and lesson_part
    ):

        return (
            f"{question_part}\n\n"
            f"{lesson_part}"
        )

    if question_part:

        return question_part

    if lesson_part:

        return lesson_part

    # ========================================================
    # 3. LOCAL MATHEMATICAL SOLVER
    # ========================================================
    #
    # IMPORTANT:
    #
    # This is the part that was missing from the old
    # explanation_generator.py.
    #
    # Example:
    #
    #     Solve 2x + 5 = 15
    #
    # If the question is not available inside lesson data,
    # the local solution_generator is used.
    #
    # ========================================================

    local_solution = (
        _generate_local_solution(
            question=question,
            language=language,
            context=context,
        )
    )

    if local_solution:

        return local_solution

    # ========================================================
    # 4. FALLBACK
    # ========================================================

    labels = TEXT[
        language
    ]

    return (
        (
            "Let's solve it step by step."
            if language == "en"
            else
            "අපි මෙය පියවරෙන් පියවර බලමු."
        )
        + "\n\n"
        + labels[
            "not_found"
        ]
        + "\n\n"
        + labels[
            "encouragement"
        ]
    )


# ============================================================
# PERFORMANCE-AWARE EXPLANATION
# ============================================================

def generate_performance_explanation(
    question: str,
    score: float,
    language: str = "en",
    context: Optional[
        Dict[str, Any]
    ] = None
) -> Dict[str, Any]:

    category = classify_score(
        score
    )

    explanation = (
        generate_explanation(
            question=question,
            language=language,
            context=context,
        )
    )

    if _normalize_language(
        language
    ) == "si":

        message = (
            f"ඔබගේ ලකුණු මට්ටම: "
            f"{category}. "
            f"{explanation}"
        )

    else:

        message = (
            f"Your performance level is "
            f"{category}. "
            f"{explanation}"
        )

    return {
        "score": score,
        "performanceLevel": category,
        "explanation": message,
    }