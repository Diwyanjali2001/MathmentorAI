from typing import Any, Dict, List, Optional, Tuple
import re
import math

from algorithms.score_classifier import classify_score


TEXT = {
    "en": {
        "step_by_step": "Let's solve this step by step.",
        "your_answer": "Your answer",
        "correct_answer": "Correct answer",
        "check_work": "Check each step carefully.",
        "mistake": "There appears to be a mistake in the working.",
        "no_solution":
            "A complete solution could not be generated automatically.",
        "equation_given": "Given:",
        "move_term": "Move the term to the other side.",
        "subtract_constant":
            "Subtract the constant from both sides.",
        "add_constant":
            "Add the constant to both sides.",
        "divide_coefficient":
            "Divide both sides by the coefficient of the variable.",
        "multiply_both_sides":
            "Multiply both sides by the denominator.",
        "simplify": "Simplify both sides.",
        "therefore": "Therefore",
        "quadratic_form": "Write the equation in standard form.",
        "quadratic_solve": "Solve the quadratic equation.",
        "solution_set": "The solution(s) are:",
        "no_real_solution": "There is no real solution.",
        "infinite_solutions":
            "Both sides are equivalent, so there are infinitely many solutions.",
        "no_solution_equation":
            "The equation has no solution.",
        "unsupported_equation":
            "This equation type is not currently supported by the local solver.",
        "unsupported_expression":
            "This expression could not be evaluated automatically.",
        "substitute": "Substitute the given values.",
        "simplified_expression": "Simplified expression:",
        "expression_value": "The value of the expression is",
        "factor_form": "Factorised form:",
        "wrong_answer_intro": "Let\'s see where the mistake happened.",
        "wrong_answer_final": "Therefore, the correct answer is",
    },

    "si": {
        "step_by_step": "අපි මෙය පියවරෙන් පියවර විසඳමු.",
        "your_answer": "ඔබගේ පිළිතුර",
        "correct_answer": "නිවැරදි පිළිතුර",
        "check_work": "සෑම පියවරක්ම හොඳින් පරීක්ෂා කරන්න.",
        "mistake":
            "ගණනය කිරීමේදී වැරැද්දක් සිදුවී ඇති බව පෙනේ.",
        "no_solution":
            "සම්පූර්ණ විසඳුමක් ස්වයංක්‍රීයව ජනනය කළ නොහැකි විය.",
        "equation_given": "දී ඇති සමීකරණය:",
        "move_term": "පදය අනෙක් පසට ගෙන යන්න.",
        "subtract_constant":
            "දෙපසින්ම ස්ථාවර අගය අඩු කරන්න.",
        "add_constant":
            "දෙපසටම ස්ථාවර අගය එකතු කරන්න.",
        "divide_coefficient":
            "විචල්‍යයේ සංගුණකයෙන් දෙපසම බෙදන්න.",
        "multiply_both_sides":
            "හරයෙන් මිදීමට දෙපසම එම සංඛ්‍යාවෙන් ගුණ කරන්න.",
        "simplify": "දෙපසම සරල කරන්න.",
        "therefore": "එබැවින්",
        "quadratic_form": "සමීකරණය සම්මත ආකාරයට ලියන්න.",
        "quadratic_solve": "ද්විතීයික සමීකරණය විසඳන්න.",
        "solution_set": "විසඳුම්:",
        "no_real_solution": "සැබෑ විසඳුමක් නොමැත.",
        "infinite_solutions":
            "දෙපසම සමාන බැවින් අසීමිත විසඳුම් ඇත.",
        "no_solution_equation":
            "මෙම සමීකරණයට විසඳුමක් නොමැත.",
        "unsupported_equation":
            "මෙම සමීකරණ වර්ගය දැනට local solver එකෙන් සහය නොදක්වයි.",
        "unsupported_expression":
            "මෙම ප්‍රකාශනය ස්වයංක්‍රීයව ගණනය කළ නොහැක.",
        "substitute": "ලබා දී ඇති අගයන් ආදේශ කරන්න.",
        "simplified_expression": "සරල කළ ප්‍රකාශනය:",
        "expression_value": "ප්‍රකාශනයේ අගය",
        "factor_form": "සාධක ආකාරය:",
        "wrong_answer_intro": "වැරැද්ද සිදුවූ ස්ථානය බලමු.",
        "wrong_answer_final": "එබැවින් නිවැරදි පිළිතුර",
    }
}


def _normalize_language(language: str) -> str:
    if not language:
        return "en"

    language = str(language).strip().lower()

    if language in ("si", "sin", "sinhala"):
        return "si"

    return "en"


def _format_number(value: Any) -> str:
    """Return a clean human-readable number."""

    try:
        numeric = float(value)

        if numeric.is_integer():
            return str(int(numeric))

        return f"{numeric:g}"

    except (TypeError, ValueError):
        return str(value)


def _format_sympy_value(value: Any) -> str:
    """Format SymPy values for student-friendly output."""

    text = str(value)

    # Common school notation.
    text = text.replace("**", "^")
    text = text.replace("*", "×")

    # SymPy rational output.
    text = re.sub(
        r"(?<![\w)])\(([-+]?\d+)/(\d+)\)",
        r"\1/\2",
        text
    )

    return text


def _clean_math_text(
    text: str
) -> str:
    """Normalize common mathematical symbols and spacing."""

    if text is None:
        return ""

    text = str(text).strip()

    replacements = {
        "×": "*",
        "✕": "*",
        "·": "*",
        "÷": "/",
        "−": "-",
        "–": "-",
        "—": "-",
        "＝": "=",
        "²": "^2",
        "³": "^3",
        "⁴": "^4",
        "⁵": "^5",
        "⁶": "^6",
        "⁷": "^7",
        "⁸": "^8",
        "⁹": "^9",
    }

    for source, target in replacements.items():
        text = text.replace(
            source,
            target
        )

    return text


def _clean_question_wrapper(
    question: str
) -> str:
    """
    Remove common natural-language wrappers while preserving
    the mathematical expression/equation.

    Examples:
        solve x + 3 = 15
        Solve for x: 2x + 4 = 10
        find x = 7
        evaluate 3 + 4
    """

    text = _clean_math_text(
        question
    )

    # Common leading phrases.
    patterns = [
        r"^\s*please\s+solve\s*:?\s*",
        r"^\s*solve\s+for\s+[A-Za-z]\s*:?\s*",
        r"^\s*solve\s*:?\s*",
        r"^\s*find\s+the\s+value\s+of\s*:?\s*",
        r"^\s*find\s+the\s+value\s+of\s+[A-Za-z]\s*:?\s*",
        r"^\s*find\s+[A-Za-z]\s*:?\s*",
        r"^\s*evaluate\s*:?\s*",
        r"^\s*calculate\s*:?\s*",
        r"^\s*simplify\s*:?\s*",
        r"^\s*factorise\s*:?\s*",
        r"^\s*factorize\s*:?\s*",
        r"^\s*factor\s*:?\s*",
    ]

    for pattern in patterns:
        text = re.sub(
            pattern,
            "",
            text,
            flags=re.IGNORECASE
        )

    return text.strip().rstrip(
        "?.!"
    )


def _normalize_expression_for_sympy(
    expression: str
) -> str:
    """
    Convert common school-algebra notation into SymPy syntax.
    """

    expression = _clean_math_text(
        expression
    )

    expression = expression.replace(
        "^",
        "**"
    )

    # --------------------------------------------------------
    # Mixed number support: 1 1/2 -> 1 + 1/2
    # --------------------------------------------------------

    expression = re.sub(
        r"\b(\d+)\s+(\d+/\d+)\b",
        r"(\1 + \2)",
        expression
    )

    # --------------------------------------------------------
    # Implicit multiplication:
    # 2x -> 2*x
    # 3(a+b) -> 3*(a+b)
    # x(y+1) -> x*(y+1)
    # 2xy -> 2*x*y
    # xy -> x*y
    # --------------------------------------------------------

    expression = re.sub(
        r"(\d|\))\s*(?=[A-Za-z])",
        r"\1*",
        expression
    )

    expression = re.sub(
        r"([A-Za-z])\s*(?=\()",
        r"\1*",
        expression
    )

    expression = re.sub(
        r"\)\s*(?=[A-Za-z0-9])",
        ")*",
        expression
    )

    # Common two-letter products used in school algebra.
    expression = re.sub(
        r"\b([A-Za-z])([A-Za-z])\b",
        r"\1*\2",
        expression
    )

    return expression


def _sympy_locals(
    expression: str,
    sp: Any
) -> Dict[str, Any]:
    """
    Build symbols for single-letter variables.
    """

    names = sorted(
        set(
            re.findall(
                r"(?<!\d)([A-Za-z])(?!\d)",
                expression
            )
        )
    )

    return {
        name: sp.Symbol(
            name
        )
        for name in names
    }


def _parse_math_expression(
    expression: str,
    sp: Any
) -> Optional[Any]:

    try:

        normalized = _normalize_expression_for_sympy(
            expression
        )

        local_dict = _sympy_locals(
            normalized,
            sp
        )

        return sp.sympify(
            normalized,
            locals=local_dict
        )

    except Exception:
        return None


# ============================================================
# SIMPLE ARITHMETIC
# ============================================================

def _solve_simple_arithmetic(
    question: str
) -> Optional[Dict[str, Any]]:

    pattern = re.compile(
        r"^\s*(-?\d+(?:\.\d+)?)\s*"
        r"([+\-*/])\s*"
        r"(-?\d+(?:\.\d+)?)\s*$"
    )

    match = pattern.match(
        question
    )

    if not match:
        return None

    first = float(
        match.group(1)
    )

    operator = match.group(2)

    second = float(
        match.group(3)
    )

    if operator == "+":

        result = first + second

        steps = [
            f"Identify the numbers: {_format_number(first)} and {_format_number(second)}.",
            f"Add {_format_number(first)} and {_format_number(second)}.",
            f"The answer is {_format_number(result)}."
        ]

    elif operator == "-":

        result = first - second

        steps = [
            f"Identify the numbers: {_format_number(first)} and {_format_number(second)}.",
            f"Subtract {_format_number(second)} from {_format_number(first)}.",
            f"The answer is {_format_number(result)}."
        ]

    elif operator == "*":

        result = first * second

        steps = [
            f"Identify the numbers: {_format_number(first)} and {_format_number(second)}.",
            f"Multiply {_format_number(first)} by {_format_number(second)}.",
            f"The answer is {_format_number(result)}."
        ]

    elif operator == "/":

        if second == 0:
            return {
                "supported": True,
                "answer": None,
                "steps": [
                    "Division by zero is not allowed."
                ]
            }

        result = first / second

        steps = [
            f"Identify the dividend: {_format_number(first)}.",
            f"Identify the divisor: {_format_number(second)}.",
            f"Divide {_format_number(first)} by {_format_number(second)}.",
            f"The answer is {_format_number(result)}."
        ]

    else:
        return None

    return {
        "supported": True,
        "method": "ARITHMETIC",
        "answer": result,
        "steps": steps
    }


# ============================================================
# LESSON EXAMPLE
# ============================================================

def _find_lesson_solution(
    question: str,
    lesson_content: Optional[Dict[str, Any]]
) -> Optional[Dict[str, Any]]:

    if not lesson_content:
        return None

    slides = lesson_content.get(
        "slides",
        []
    )

    if not isinstance(
        slides,
        list
    ):
        return None

    question_clean = _clean_math_text(
        question
    ).strip().lower()

    # --------------------------------------------------------
    # Actual slide format:
    #
    # slide.question
    # slide.steps
    # slide.answer
    # --------------------------------------------------------

    for slide in slides:

        if not isinstance(
            slide,
            dict
        ):
            continue

        slide_question = _clean_math_text(
            str(
                slide.get(
                    "question",
                    ""
                )
            )
        ).strip().lower()

        if (
            slide_question
            and slide_question == question_clean
        ):

            return {
                "supported": True,
                "answer": slide.get(
                    "answer"
                ),
                "steps": slide.get(
                    "steps",
                    []
                ),
                "source": "lesson",
                "slideNumber": slide.get(
                    "slideNumber"
                ),
                "slideTitle": slide.get(
                    "title"
                )
            }

        # ----------------------------------------------------
        # Backward compatible nested examples[]
        # ----------------------------------------------------

        examples = slide.get(
            "examples",
            []
        )

        if not isinstance(
            examples,
            list
        ):
            continue

        for example in examples:

            if not isinstance(
                example,
                dict
            ):
                continue

            example_question = _clean_math_text(
                str(
                    example.get(
                        "question",
                        ""
                    )
                )
            ).strip().lower()

            if (
                example_question
                and example_question == question_clean
            ):

                return {
                    "supported": True,
                    "answer": example.get(
                        "answer"
                    ),
                    "steps": example.get(
                        "steps",
                        []
                    ),
                    "source": "lesson",
                    "slideNumber": slide.get(
                        "slideNumber"
                    ),
                    "slideTitle": slide.get(
                        "title"
                    )
                }

    return None


def _question_words(
    text: str
) -> set:
    """
    Extract meaningful normalized words for lightweight lesson
    question similarity matching.

    Supports both English and Sinhala (Unicode) text.
    """

    if not text:
        return set()

    text = str(
        text
    ).lower()

    # Normalize common mathematical symbols before tokenizing.
    replacements = {
        "×": " ",
        "✕": " ",
        "·": " ",
        "÷": " ",
        "−": "-",
        "–": "-",
        "—": "-",
        "＝": "=",
    }

    for source, target in replacements.items():
        text = text.replace(
            source,
            target
        )

    # IMPORTANT:
    # Do not use [a-zA-Z0-9] here because that removes Sinhala.
    # Python 3 regex \w with UNICODE preserves Sinhala letters,
    # English letters, numbers and other Unicode word characters.
    text = re.sub(
        r"[^\w\s+\-*/=^]",
        " ",
        text,
        flags=re.UNICODE
    )

    text = re.sub(
        r"\s+",
        " ",
        text
    ).strip()

    # English stop words only.
    # Sinhala words are intentionally preserved.
    stop_words = {
        "what",
        "is",
        "the",
        "a",
        "an",
        "of",
        "for",
        "in",
        "on",
        "to",
        "and",
        "when",
        "find",
        "which",
        "are",
        "how",
        "much",
        "calculate",
        "construct",
        "write",
        "give",
        "using",
        "your",
        "answer",
        "please",
        "solve",
        "evaluate",
    }

    return {
        word
        for word in text.split()
        if len(word) > 1
        and word not in stop_words
    }



def _find_related_lesson_solution(
    question: str,
    lesson_content: Optional[Dict[str, Any]],
    question_data: Optional[Dict[str, Any]] = None
) -> Optional[Dict[str, Any]]:
    """
    Find a closely related worked lesson example when the
    student's quiz wording does not exactly match the slide
    question wording.

    This is an additional fallback after the original exact
    lesson-example lookup, so the existing behavior is preserved.
    """

    if not lesson_content:
        return None

    slides = lesson_content.get(
        "slides",
        []
    )

    if not isinstance(
        slides,
        list
    ):
        return None

    target_questions = [
        str(question or "").strip()
    ]

    if isinstance(
        question_data,
        dict
    ):
        data_question = str(
            question_data.get(
                "questionText",
                ""
            )
        ).strip()

        if data_question:
            target_questions.append(
                data_question
            )

    target_words = set()

    for target in target_questions:
        target_words.update(
            _question_words(target)
        )

    if not target_words:
        return None

    requested_subtopic = None

    if isinstance(
        question_data,
        dict
    ):
        requested_subtopic = str(
            question_data.get(
                "subtopicId",
                ""
            )
        ).strip().lower()

    best_slide = None
    best_score = 0

    for slide in slides:

        if not isinstance(
            slide,
            dict
        ):
            continue

        slide_subtopic = str(
            slide.get(
                "subtopicId",
                ""
            )
        ).strip().lower()

        subtopic_bonus = 0

        if (
            requested_subtopic
            and slide_subtopic
            and requested_subtopic == slide_subtopic
        ):
            subtopic_bonus = 100

        slide_question = str(
            slide.get(
                "question",
                ""
            )
        ).strip()

        slide_text = " ".join([
            str(slide.get("title", "") or ""),
            str(slide.get("content", "") or ""),
            slide_question,
            str(slide.get("answer", "") or "")
        ])

        slide_words = _question_words(
            slide_text
        )

        overlap = len(
            target_words & slide_words
        )

        score = (
            overlap * 10
            + subtopic_bonus
        )

        if slide_question:

            slide_question_words = _question_words(
                slide_question
            )

            question_overlap = len(
                target_words
                & slide_question_words
            )

            score += question_overlap * 25

        examples = slide.get(
            "examples",
            []
        )

        if isinstance(
            examples,
            list
        ):
            for example in examples:

                if not isinstance(
                    example,
                    dict
                ):
                    continue

                example_question = str(
                    example.get(
                        "question",
                        ""
                    )
                ).strip()

                example_words = _question_words(
                    example_question
                )

                example_overlap = len(
                    target_words
                    & example_words
                )

                example_score = (
                    example_overlap * 30
                    + subtopic_bonus
                )

                if example_score > score:
                    score = example_score

                    best_slide = {
                        "answer": example.get(
                            "answer"
                        ),
                        "steps": example.get(
                            "steps",
                            []
                        ),
                        "source": "related_lesson_example",
                        "slideNumber": slide.get(
                            "slideNumber"
                        ),
                        "slideTitle": slide.get(
                            "title"
                        )
                    }

        if score > best_score and slide_question:

            best_score = score

            best_slide = {
                "answer": slide.get(
                    "answer"
                ),
                "steps": slide.get(
                    "steps",
                    []
                ),
                "source": "related_lesson",
                "slideNumber": slide.get(
                    "slideNumber"
                ),
                "slideTitle": slide.get(
                    "title"
                )
            }

    if best_slide is None or best_score < 20:
        return None

    return best_slide


def _build_contextual_wrong_answer_steps(
    question: str,
    student_answer: Optional[str],
    correct_answer: Optional[str],
    lesson_solution: Optional[Dict[str, Any]],
    question_data: Optional[Dict[str, Any]],
    language: str
) -> List[str]:
    """
    Build a concise, student-friendly wrong-answer explanation.

    Priority:
        1. Student's answer
        2. Actual correct option/value from question data
        3. Mistake explanation
        4. Relevant lesson steps
        5. Question-data explanation
        6. Final correct answer

    Existing lesson/question data is preserved, but repeated or
    semantically duplicate explanations are removed from the final
    student-facing steps.
    """

    text = TEXT[
        language
    ]

    steps: List[str] = []

    def normalize_step(value: Any) -> str:
        if value is None:
            return ""

        value = str(value).strip()

        # Remove existing step numbering so that _format_steps()
        # remains the only source of numbering.
        value = re.sub(
            r"^\s*(?:step|පියවර)\s*\d+\s*[:.-]\s*",
            "",
            value,
            flags=re.IGNORECASE
        )

        value = re.sub(
            r"\s+",
            " ",
            value
        )

        return value.strip()

    def normalize_for_comparison(value: Any) -> str:
        value = normalize_step(value)

        if not value:
            return ""

        value = value.lower()

        # Normalize common mathematical symbols for duplicate detection.
        value = value.replace("×", "*")
        value = value.replace("✕", "*")
        value = value.replace("·", "*")
        value = value.replace("÷", "/")
        value = value.replace("−", "-")

        # Sinhala/English wording will remain intact here. We only
        # normalize whitespace and punctuation for comparison.
        value = re.sub(
            r"[^\w\s*+\-/=^]",
            " ",
            value,
            flags=re.UNICODE
        )

        value = re.sub(
            r"\s+",
            " ",
            value
        )

        return value.strip()

    def append_unique(
        value: Any
    ) -> None:
        value = normalize_step(value)

        if not value:
            return

        normalized = normalize_for_comparison(
            value
        )

        if not normalized:
            return

        # Avoid exact/near-exact duplicate explanations.
        for existing in steps:
            existing_normalized = normalize_for_comparison(
                existing
            )

            if normalized == existing_normalized:
                return

            if (
                len(normalized) > 20
                and len(existing_normalized) > 20
                and (
                    normalized in existing_normalized
                    or existing_normalized in normalized
                )
            ):
                return

        steps.append(
            value
        )

    # --------------------------------------------------------
    # 1. Student answer
    # --------------------------------------------------------

    student_text = (
        str(student_answer).strip()
        if student_answer is not None
        else ""
    )

    if student_text:
        append_unique(
            f"{text['your_answer']}: {student_text}"
        )

    # --------------------------------------------------------
    # 2. Resolve actual correct answer
    # --------------------------------------------------------

    resolved_correct = (
        str(correct_answer).strip()
        if correct_answer is not None
        else ""
    )

    if not resolved_correct and isinstance(
        question_data,
        dict
    ):
        resolved_correct = str(
            question_data.get(
                "correctAnswer",
                ""
            )
        ).strip()

    # --------------------------------------------------------
    # Resolve MCQ option text.
    # --------------------------------------------------------

    option_text = None

    if (
        isinstance(question_data, dict)
        and resolved_correct
    ):

        option_key = (
            f"option{resolved_correct.upper()}"
        )

        option_value = question_data.get(
            option_key
        )

        if option_value is not None:
            option_text = str(
                option_value
            ).strip()

    # --------------------------------------------------------
    # 3. Correct answer
    # --------------------------------------------------------

    if resolved_correct:

        if option_text:
            append_unique(
                f"{text['correct_answer']}: "
                f"{option_text} ({resolved_correct})"
            )
        else:
            append_unique(
                f"{text['correct_answer']}: "
                f"{resolved_correct}"
            )

    # --------------------------------------------------------
    # 4. Mistake introduction
    # --------------------------------------------------------

    if student_text:
        append_unique(
            text["wrong_answer_intro"]
        )

    # --------------------------------------------------------
    # 5. Relevant lesson steps
    # --------------------------------------------------------

    lesson_steps = []

    if isinstance(
        lesson_solution,
        dict
    ):
        lesson_steps = lesson_solution.get(
            "steps",
            []
        )

    if isinstance(
        lesson_steps,
        list
    ):

        for lesson_step in lesson_steps:
            if lesson_step is None:
                continue

            lesson_step_text = normalize_step(
                lesson_step
            )

            if not lesson_step_text:
                continue

            append_unique(
                lesson_step_text
            )

    # --------------------------------------------------------
    # 6. Preserve question-data explanation.
    # --------------------------------------------------------

    data_explanation = ""

    if isinstance(
        question_data,
        dict
    ):
        data_explanation = str(
            question_data.get(
                "explanation",
                ""
            )
        ).strip()

    if data_explanation:
        append_unique(
            data_explanation
        )

    # --------------------------------------------------------
    # 7. Specific mistake comparison for known MCQ options.
    # --------------------------------------------------------

    if (
        student_text
        and resolved_correct
        and option_text
        and student_text.strip().upper()
        != resolved_correct.strip().upper()
    ):

        # Determine whether the question is clearly asking about
        # multiplication/"times". This keeps the specific sentence
        # from being incorrectly applied to unrelated questions.

        combined_question_text = ""

        if isinstance(
            question_data,
            dict
        ):
            combined_question_text = str(
                question_data.get(
                    "questionText",
                    question
                )
            )
        else:
            combined_question_text = str(
                question
            )

        multiplication_question = bool(
            re.search(
                r"\b(times|multiplied|multiply|product)\b",
                combined_question_text,
                flags=re.IGNORECASE
            )
        )

        sinhala_multiplication_question = (
            "ගුණ"
            in combined_question_text
            or "තුන් ගුණ"
            in combined_question_text
            or "ගුණය"
            in combined_question_text
        )

        multiplication_mistake = (
            multiplication_question
            or sinhala_multiplication_question
        )

        if multiplication_mistake:

            if language == "en":
                append_unique(
                    f"Your answer '{student_text}' represents "
                    f"an addition, but the question asks for "
                    f"three times m, which means 3 × m."
                )
            else:
                append_unique(
                    f"ඔබගේ '{student_text}' පිළිතුර එකතු කිරීමක් "
                    f"නිරූපණය කරයි. නමුත් ප්‍රශ්නයේ m හි තුන් ගුණය "
                    f"ඉල්ලා ඇත. තුන් ගුණය යනු 3 × m වේ."
                )

        else:

            if language == "en":
                append_unique(
                    f"Your answer '{student_text}' does not match "
                    f"the required operation or value in the question."
                )
            else:
                append_unique(
                    f"ඔබගේ '{student_text}' පිළිතුර ප්‍රශ්නයේ "
                    f"අවශ්‍ය ක්‍රමයට හෝ අගයට නොගැළපේ."
                )

        if language == "en":
            append_unique(
                f"Therefore, the correct answer is {option_text}."
            )
        else:
            append_unique(
                f"එබැවින් නිවැරදි පිළිතුර {option_text} වේ."
            )

    elif (
        resolved_correct
        and option_text
    ):

        if language == "en":
            append_unique(
                f"Therefore, the correct answer is {option_text}."
            )
        else:
            append_unique(
                f"එබැවින් නිවැරදි පිළිතුර {option_text} වේ."
            )

    # --------------------------------------------------------
    # 8. Ensure there is always a useful result when a correct
    # answer exists, without inventing a solution.
    # --------------------------------------------------------

    if not steps:

        append_unique(
            text["check_work"]
        )

    return steps



# ============================================================
# LOCAL ALGEBRA HELPERS
# ============================================================

def _load_sympy():
    """
    SymPy is imported locally so that lesson and arithmetic
    features continue to work even if it is not installed.

    Algebraic equation solving requires:
        pip install sympy
    """

    try:
        import sympy as sp
        return sp

    except ImportError:
        return None


def _extract_equation(
    question: str
) -> Optional[str]:

    text = _clean_question_wrapper(
        question
    )

    if "=" not in text:
        return None

    # Keep the portion containing the first equation.
    # This also handles simple surrounding text.
    candidates = re.findall(
        r"[A-Za-z0-9_().+\-*/\s^=]+",
        text
    )

    for candidate in candidates:

        candidate = candidate.strip()

        if "=" in candidate:
            return candidate

    return text


def _parse_equation(
    equation: str,
    sp: Any
) -> Optional[Tuple[Any, Any]]:

    try:

        left_text, right_text = equation.split(
            "=",
            1
        )

        left = _parse_math_expression(
            left_text,
            sp
        )

        right = _parse_math_expression(
            right_text,
            sp
        )

        if left is None or right is None:
            return None

        return left, right

    except Exception:
        return None


def _find_equation_variables(
    left: Any,
    right: Any
) -> List[Any]:

    variables = (
        set(
            getattr(
                left,
                "free_symbols",
                set()
            )
        )
        |
        set(
            getattr(
                right,
                "free_symbols",
                set()
            )
        )
    )

    return sorted(
        variables,
        key=lambda symbol: str(symbol)
    )


def _linear_equation_steps(
    left: Any,
    right: Any,
    variable: Any,
    solution: Any,
    sp: Any,
    language: str
) -> List[str]:
    """
    Generate clear local steps for a one-variable linear
    equation.

    Examples:
        x + 3 = 15
        x - 5 = 10
        2x = 14
        2x + 3 = 11
        5x + 2 = 2x + 11
        x/2 + 4 = 10
        2(x + 3) = 14
    """

    text = TEXT[
        language
    ]

    left_expanded = sp.expand(
        left
    )

    right_expanded = sp.expand(
        right
    )

    variable_text = str(
        variable
    )

    steps: List[str] = [
        (
            f"{text['equation_given']} "
            f"{_format_sympy_value(left_expanded)} = "
            f"{_format_sympy_value(right_expanded)}"
        )
    ]

    difference = sp.expand(
        left_expanded - right_expanded
    )

    coefficient = sp.simplify(
        difference.coeff(
            variable
        )
    )

    constant = sp.simplify(
        difference.subs(
            variable,
            0
        )
    )

    if coefficient == 0:

        if constant == 0:

            steps.append(
                text[
                    "infinite_solutions"
                ]
            )

            return steps

        steps.append(
            text[
                "no_solution_equation"
            ]
        )

        return steps

    # ax + b = 0
    # ax = -b
    target = sp.simplify(
        -constant
    )

    if constant != 0:

        steps.append(
            (
                f"{text['move_term']} "
                f"{_format_sympy_value(coefficient)}"
                f"{variable_text} = "
                f"{_format_sympy_value(target)}"
            )
        )

    # --------------------------------------------------------
    # Divide by coefficient
    # --------------------------------------------------------

    if coefficient != 1:

        coefficient_text = _format_sympy_value(
            coefficient
        )

        solution_text = _format_sympy_value(
            solution
        )

        steps.append(
            (
                f"{text['divide_coefficient']} "
                f"{coefficient_text}."
            )
        )

        steps.append(
            f"{variable_text} = {solution_text}"
        )

    else:

        steps.append(
            f"{variable_text} = "
            f"{_format_sympy_value(solution)}"
        )

    steps.append(
        f"{text['therefore']}, "
        f"{variable_text} = "
        f"{_format_sympy_value(solution)}."
    )

    return steps


def _quadratic_equation_steps(
    left: Any,
    right: Any,
    variable: Any,
    solutions: List[Any],
    sp: Any,
    language: str
) -> List[str]:

    text = TEXT[
        language
    ]

    difference = sp.expand(
        left - right
    )

    steps = [
        (
            f"{text['equation_given']} "
            f"{_format_sympy_value(left)} = "
            f"{_format_sympy_value(right)}"
        ),
        text[
            "quadratic_form"
        ],
        f"{_format_sympy_value(difference)} = 0",
        text[
            "quadratic_solve"
        ]
    ]

    if solutions:

        real_solutions = [
            solution
            for solution in solutions
            if solution.is_real is not False
        ]

        if real_solutions:

            solution_text = ", ".join(
                _format_sympy_value(
                    solution
                )
                for solution in real_solutions
            )

            steps.append(
                f"{text['solution_set']} "
                f"{solution_text}"
            )

        else:

            steps.append(
                text[
                    "no_real_solution"
                ]
            )

    else:

        steps.append(
            text[
                "no_real_solution"
            ]
        )

    return steps


def _solve_algebraic_equation(
    question: str,
    language: str = "en"
) -> Optional[Dict[str, Any]]:
    """
    Solve a school-level algebra equation locally.

    Supports one-variable linear/quadratic equations,
    fractions, decimals, parentheses and implicit multiplication.

    Examples:
        x + 3 = 15
        2x + 3 = 11
        5x + 2 = 2x + 11
        x/2 + 4 = 10
        2(x + 3) = 14
        x^2 - 5x + 6 = 0
    """

    equation = _extract_equation(
        question
    )

    if not equation:
        return None

    sp = _load_sympy()

    if sp is None:

        return {
            "supported": False,
            "method": "ALGEBRA_REQUIRES_SYMPY",
            "reason": "SYMPY_NOT_INSTALLED",
            "steps": [
                TEXT[
                    language
                ][
                    "unsupported_equation"
                ]
            ]
        }

    parsed = _parse_equation(
        equation,
        sp
    )

    if not parsed:
        return None

    left, right = parsed

    variables = _find_equation_variables(
        left,
        right
    )

    # --------------------------------------------------------
    # No variable: just evaluate the equality.
    # --------------------------------------------------------

    if not variables:

        difference = sp.simplify(
            left - right
        )

        if difference == 0:

            return {
                "supported": True,
                "method": "EQUALITY_CHECK",
                "answer": True,
                "steps": [
                    (
                        f"{TEXT[language]['equation_given']} "
                        f"{_format_sympy_value(left)} = "
                        f"{_format_sympy_value(right)}"
                    ),
                    (
                        "Both sides are equal."
                        if language == "en"
                        else "දෙපසම සමාන වේ."
                    )
                ]
            }

        return {
            "supported": True,
            "method": "EQUALITY_CHECK",
            "answer": False,
            "steps": [
                (
                    f"{TEXT[language]['equation_given']} "
                    f"{_format_sympy_value(left)} = "
                    f"{_format_sympy_value(right)}"
                ),
                (
                    "The two sides are not equal."
                    if language == "en"
                    else "දෙපසම සමාන නොවේ."
                )
            ]
        }

    # This local solver intentionally focuses on one variable
    # so that Grade 6-11 school algebra remains deterministic.
    if len(variables) != 1:

        return {
            "supported": False,
            "method": "UNSUPPORTED_MULTI_VARIABLE",
            "reason": "MULTIPLE_VARIABLES",
            "steps": [
                TEXT[
                    language
                ][
                    "unsupported_equation"
                ]
            ]
        }

    variable = variables[0]

    try:

        difference = sp.expand(
            left - right
        )

        degree = sp.degree(
            difference,
            variable
        )

        # ----------------------------------------------------
        # Linear
        # ----------------------------------------------------

        if degree == 1:

            solutions = sp.solve(
                sp.Eq(
                    left,
                    right
                ),
                variable
            )

            if not solutions:

                return {
                    "supported": True,
                    "method": "LINEAR_EQUATION",
                    "answer": None,
                    "steps": [
                        TEXT[
                            language
                        ][
                            "no_solution_equation"
                        ]
                    ]
                }

            solution = sp.simplify(
                solutions[0]
            )

            return {
                "supported": True,
                "method": "LINEAR_EQUATION",
                "answer": solution,
                "variable": str(variable),
                "steps": _linear_equation_steps(
                    left=left,
                    right=right,
                    variable=variable,
                    solution=solution,
                    sp=sp,
                    language=language
                ),
                "equation": equation
            }

        # ----------------------------------------------------
        # Quadratic
        # ----------------------------------------------------

        if degree == 2:

            solutions = sp.solve(
                sp.Eq(
                    left,
                    right
                ),
                variable
            )

            return {
                "supported": True,
                "method": "QUADRATIC_EQUATION",
                "answer": solutions,
                "variable": str(variable),
                "steps": _quadratic_equation_steps(
                    left=left,
                    right=right,
                    variable=variable,
                    solutions=solutions,
                    sp=sp,
                    language=language
                ),
                "equation": equation
            }

        return {
            "supported": False,
            "method": "UNSUPPORTED_DEGREE",
            "reason": "UNSUPPORTED_DEGREE",
            "steps": [
                TEXT[
                    language
                ][
                    "unsupported_equation"
                ]
            ]
        }

    except Exception:
        return None


# ============================================================
# EXPRESSION EVALUATION / SUBSTITUTION
# ============================================================

def _extract_assignments(
    text: str
) -> Dict[str, float]:

    assignments: Dict[str, float] = {}

    for name, value in re.findall(
        r"([A-Za-z])\s*=\s*(-?\d+(?:\.\d+)?)",
        text
    ):

        assignments[
            name
        ] = float(
            value
        )

    return assignments


def _solve_expression_with_values(
    question: str,
    language: str = "en"
) -> Optional[Dict[str, Any]]:
    """
    Solve expressions with supplied values.

    Examples:
        3x + 2 when x = 4
        2a + b when a = 3 and b = 5
        find 3x + 2 for x = 4
    """

    sp = _load_sympy()

    if sp is None:
        return None

    assignments = _extract_assignments(
        question
    )

    if not assignments:
        return None

    # --------------------------------------------------------
    # Remove assignment clauses from the question so that the
    # remaining text is treated as the expression.
    # --------------------------------------------------------

    expression_text = re.sub(
        r"\b[A-Za-z]\s*=\s*-?\d+(?:\.\d+)?",
        "",
        question
    )

    expression_text = re.sub(
        r"\b(?:when|if|for)\b",
        "",
        expression_text,
        flags=re.IGNORECASE
    ).strip()

    # Remove common wrappers.
    expression_text = _clean_question_wrapper(
        expression_text
    )

    expression = _parse_math_expression(
        expression_text,
        sp
    )

    if expression is None:
        return None

    substitutions = {
        sp.Symbol(name): value
        for name, value
        in assignments.items()
    }

    try:

        substituted = expression.subs(
            substitutions
        )

        result = sp.simplify(
            substituted
        )

        if expression.free_symbols - set(
            substitutions.keys()
        ):
            return None

        if language == "en":
            steps = [
                TEXT[language]["substitute"],
                (
                    f"{_format_sympy_value(expression)} → "
                    f"{_format_sympy_value(substituted)}"
                ),
                (
                    f"{TEXT[language]['expression_value']} "
                    f"{_format_sympy_value(result)}."
                )
            ]
        else:
            steps = [
                TEXT[language]["substitute"],
                (
                    f"{_format_sympy_value(expression)} → "
                    f"{_format_sympy_value(substituted)}"
                ),
                (
                    f"{TEXT[language]['expression_value']} "
                    f"{_format_sympy_value(result)} වේ."
                )
            ]

        return {
            "supported": True,
            "method": "SUBSTITUTION",
            "answer": result,
            "steps": steps
        }

    except Exception:
        return None


# ============================================================
# SIMPLIFY / FACTORISE EXPRESSIONS
# ============================================================

def _solve_expression_operation(
    question: str,
    language: str = "en"
) -> Optional[Dict[str, Any]]:
    """
    Solve standalone school-algebra expressions.

    Supports:
        simplify 3x + 5x - 2
        simplify x^2 + 2x + 1
        factorise x^2 + 5x + 6
        evaluate 3 + 4 * 2
    """

    sp = _load_sympy()

    if sp is None:
        return None

    original = str(
        question
    ).strip()

    lower = original.lower()

    operation = None

    if (
        lower.startswith("simplify")
        or " simplify " in lower
    ):
        operation = "SIMPLIFY"

    elif (
        lower.startswith("factorise")
        or lower.startswith("factorize")
        or lower.startswith("factor ")
    ):
        operation = "FACTOR"

    elif (
        lower.startswith("evaluate")
        or lower.startswith("calculate")
    ):
        operation = "EVALUATE"

    else:
        return None

    expression_text = re.sub(
        r"^\s*(simplify|factorise|factorize|factor|evaluate|calculate)\s*:?\s*",
        "",
        original,
        flags=re.IGNORECASE
    )

    expression = _parse_math_expression(
        expression_text,
        sp
    )

    if expression is None:
        return None

    try:

        if operation == "SIMPLIFY":

            result = sp.simplify(
                expression
            )

            return {
                "supported": True,
                "method": "SIMPLIFY_EXPRESSION",
                "answer": result,
                "steps": [
                    (
                        f"{TEXT[language]['equation_given']} "
                        f"{_format_sympy_value(expression)}"
                    ),
                    (
                        f"{TEXT[language]['simplified_expression']} "
                        f"{_format_sympy_value(result)}"
                    )
                ]
            }

        if operation == "FACTOR":

            result = sp.factor(
                expression
            )

            return {
                "supported": True,
                "method": "FACTORISE_EXPRESSION",
                "answer": result,
                "steps": [
                    (
                        f"{TEXT[language]['equation_given']} "
                        f"{_format_sympy_value(expression)}"
                    ),
                    (
                        f"{TEXT[language]['factor_form']} "
                        f"{_format_sympy_value(result)}"
                    )
                ]
            }

        result = sp.simplify(
            expression
        )

        return {
            "supported": True,
            "method": "EXPRESSION_EVALUATION",
            "answer": result,
            "steps": [
                (
                    f"{TEXT[language]['equation_given']} "
                    f"{_format_sympy_value(expression)}"
                ),
                (
                    f"{TEXT[language]['expression_value']} "
                    f"{_format_sympy_value(result)}."
                    if language == "en"
                    else
                    f"{TEXT[language]['expression_value']} "
                    f"{_format_sympy_value(result)} වේ."
                )
            ]
        }

    except Exception:
        return None


# ============================================================
# FORMAT STEPS
# ============================================================

def _format_steps(
    steps: List[str],
    language: str
) -> List[str]:

    if not isinstance(
        steps,
        list
    ):
        return []

    if language == "si":

        return [
            f"පියවර {index}: {step}"
            for index, step
            in enumerate(
                steps,
                start=1
            )
        ]

    return [
        f"Step {index}: {step}"
        for index, step
        in enumerate(
            steps,
            start=1
        )
    ]


# ============================================================
# WRONG ANSWER ANALYSIS
# ============================================================

def _wrong_answer_analysis(
    student_answer: str,
    correct_answer: str,
    language: str
) -> str:

    text = TEXT[
        language
    ]

    return (
        f"{text['your_answer']}: {student_answer}\n"
        f"{text['correct_answer']}: {correct_answer}\n\n"
        f"{text['mistake']}"
    )


def _build_result(
    question: str,
    solution: Dict[str, Any],
    language: str,
    student_answer: Optional[str],
    correct_answer: Optional[str]
) -> Dict[str, Any]:

    solution_answer = solution.get(
        "answer"
    )

    if (
        correct_answer is None
        and solution_answer is not None
    ):

        correct_answer_text = (
            _format_solution_answer(
                solution_answer,
                language
            )
        )

    else:

        correct_answer_text = correct_answer

    return {
        "supported": solution.get(
            "supported",
            False
        ),
        "method": solution.get(
            "method",
            "UNKNOWN"
        ),
        "question": question,
        "steps": _format_steps(
            solution.get(
                "steps",
                []
            ),
            language
        ),
        "finalAnswer": _to_json_safe(
            solution_answer
        ),
        "language": language,
        "wrongAnswerAnalysis":
            (
                _wrong_answer_analysis(
                    student_answer,
                    correct_answer_text,
                    language
                )
                if (
                    student_answer is not None
                    and correct_answer_text is not None
                )
                else None
            )
    }


def _to_json_safe(value: Any) -> Any:
    """
    Convert SymPy/numeric values into standard JSON-serializable
    Python values before Flask jsonify() is called.
    """
    if value is None:
        return None

    if isinstance(value, dict):
        return {
            str(key): _to_json_safe(item)
            for key, item in value.items()
        }

    if isinstance(value, (list, tuple, set)):
        return [
            _to_json_safe(item)
            for item in value
        ]

    # SymPy objects expose is_Integer/is_Float/is_Rational.
    if getattr(value, "is_Integer", False):
        return int(value)

    if getattr(value, "is_Float", False):
        return float(value)

    if getattr(value, "is_Rational", False):
        numerator = int(value.p)
        denominator = int(value.q)

        if denominator == 1:
            return numerator

        return f"{numerator}/{denominator}"

    # SymPy BooleanTrue / BooleanFalse
    if value.__class__.__name__ == "BooleanTrue":
        return True

    if value.__class__.__name__ == "BooleanFalse":
        return False

    # SymPy symbolic expressions should be sent as strings.
    module_name = getattr(
        value.__class__,
        "__module__",
        ""
    )

    if module_name.startswith("sympy"):
        return str(value)

    return value


def _format_solution_answer(
    answer: Any,
    language: str = "en"
) -> str:

    if answer is None:
        return ""

    if isinstance(
        answer,
        (list, tuple, set)
    ):

        return ", ".join(
            _format_sympy_value(
                value
            )
            for value in answer
        )

    return _format_sympy_value(
        answer
    )


# ============================================================
# MAIN FUNCTION
# ============================================================

def generate_solution(
    question: str,
    student_answer: Optional[str] = None,
    correct_answer: Optional[str] = None,
    language: str = "en",
    context: Optional[
        Dict[str, Any]
    ] = None
) -> Dict[str, Any]:

    if (
        not question
        or not question.strip()
    ):
        raise ValueError(
            "Question cannot be empty."
        )

    language = _normalize_language(
        language
    )

    context = context or {}

    lesson_content = context.get(
        "lessonContent"
    )

    # ========================================================
    # 1. EXISTING LESSON EXAMPLE
    # ========================================================

    lesson_solution = _find_lesson_solution(
        question,
        lesson_content
    )

    # --------------------------------------------------------
    # Additional lesson matching for differently-worded
    # wrong-answer / question-data requests.
    # --------------------------------------------------------

    question_data = context.get(
        "questionData"
    )

    if (
        lesson_solution is None
        and student_answer is not None
        and question_data is not None
    ):
        lesson_solution = _find_related_lesson_solution(
            question=question,
            lesson_content=lesson_content,
            question_data=question_data
        )

    if lesson_solution:

        lesson_method = (
            "LESSON_WRONG_ANSWER"
            if student_answer is not None
            else "LESSON_EXAMPLE"
        )

        lesson_steps = lesson_solution.get(
            "steps",
            []
        )

        if (
            student_answer is not None
            and isinstance(
                question_data,
                dict
            )
        ):
            lesson_steps = _build_contextual_wrong_answer_steps(
                question=question,
                student_answer=student_answer,
                correct_answer=correct_answer,
                lesson_solution=lesson_solution,
                question_data=question_data,
                language=language
            )

        return _build_result(
            question=question,
            solution={
                "supported": True,
                "method": lesson_method,
                "answer":
                    lesson_solution.get(
                        "answer"
                    ),
                "steps":
                    lesson_steps
            },
            language=language,
            student_answer=student_answer,
            correct_answer=correct_answer
        )

    # ========================================================
    # 2. EXISTING QUESTIONS.JSON CONTEXT
    # ========================================================

    question_data = context.get(
        "questionData"
    )

    if isinstance(
        question_data,
        dict
    ):

        data_question = str(
            question_data.get(
                "questionText",
                ""
            )
        ).strip()

        data_explanation = str(
            question_data.get(
                "explanation",
                ""
            )
        ).strip()

        data_answer = question_data.get(
            "correctAnswer"
        )

        if data_question:

            return _build_result(
                question=question,
                solution={
                    "supported": True,
                    "method": "QUESTION_DATA",
                    "answer": data_answer,
                    "steps": (
                        [data_explanation]
                        if data_explanation
                        else []
                    )
                },
                language=language,
                student_answer=student_answer,
                correct_answer=(
                    correct_answer
                    or str(
                        data_answer
                        or ""
                    )
                )
            )

    # ========================================================
    # 3. NEW LOCAL ALGEBRA EQUATION
    # ========================================================

    algebra_solution = (
        _solve_algebraic_equation(
            question,
            language
        )
    )

    if algebra_solution is not None:

        if algebra_solution.get(
            "supported"
        ):

            return _build_result(
                question=question,
                solution=algebra_solution,
                language=language,
                student_answer=student_answer,
                correct_answer=correct_answer
            )

        if (
            algebra_solution.get(
                "reason"
            )
            == "SYMPY_NOT_INSTALLED"
        ):

            return _build_result(
                question=question,
                solution=algebra_solution,
                language=language,
                student_answer=student_answer,
                correct_answer=correct_answer
            )

    # ========================================================
    # 4. LOCAL SUBSTITUTION
    # ========================================================

    substitution_solution = (
        _solve_expression_with_values(
            question,
            language
        )
    )

    if substitution_solution:

        return _build_result(
            question=question,
            solution=substitution_solution,
            language=language,
            student_answer=student_answer,
            correct_answer=correct_answer
        )

    # ========================================================
    # 5. SIMPLIFY / FACTORISE / EVALUATE
    # ========================================================

    operation_solution = (
        _solve_expression_operation(
            question,
            language
        )
    )

    if operation_solution:

        return _build_result(
            question=question,
            solution=operation_solution,
            language=language,
            student_answer=student_answer,
            correct_answer=correct_answer
        )

    # ========================================================
    # 6. GENERAL LOCAL EXPRESSION
    # ========================================================

    sp = _load_sympy()

    if sp is not None:

        cleaned_question = (
            _clean_question_wrapper(
                question
            )
        )

        expression = _parse_math_expression(
            cleaned_question,
            sp
        )

        if expression is not None:

            # Only handle it automatically if there is no
            # unresolved variable. Otherwise a standalone
            # symbolic expression is not an answerable value.
            if not expression.free_symbols:

                result = sp.simplify(
                    expression
                )

                return _build_result(
                    question=question,
                    solution={
                        "supported": True,
                        "method":
                            "GENERAL_EXPRESSION",
                        "answer": result,
                        "steps": [
                            (
                                f"{TEXT[language]['equation_given']} "
                                f"{_format_sympy_value(expression)}"
                            ),
                            (
                                f"{TEXT[language]['expression_value']} "
                                f"{_format_sympy_value(result)}."
                                if language == "en"
                                else
                                f"{TEXT[language]['expression_value']} "
                                f"{_format_sympy_value(result)} වේ."
                            )
                        ]
                    },
                    language=language,
                    student_answer=student_answer,
                    correct_answer=correct_answer
                )

    # ========================================================
    # 7. FALLBACK
    # ========================================================

    return {
        "supported": False,
        "method": "FALLBACK",
        "question": question,
        "steps": [
            TEXT[language]["step_by_step"],
            TEXT[language]["check_work"]
        ],
        "finalAnswer": correct_answer,
        "language": language,
        "wrongAnswerAnalysis":
            (
                _wrong_answer_analysis(
                    student_answer,
                    correct_answer,
                    language
                )
                if (
                    student_answer is not None
                    and correct_answer is not None
                )
                else None
            ),
        "message":
            TEXT[language]["no_solution"]
    }


# ============================================================
# WRONG ANSWER SOLUTION
# ============================================================

def generate_wrong_answer_solution(
    question: str,
    student_answer: str,
    correct_answer: str,
    language: str = "en",
    context: Optional[
        Dict[str, Any]
    ] = None
) -> Dict[str, Any]:

    return generate_solution(
        question=question,
        student_answer=student_answer,
        correct_answer=correct_answer,
        language=language,
        context=context
    )


# ============================================================
# STEP-BY-STEP SOLUTION
# ============================================================

def generate_step_by_step(
    question: str,
    language: str = "en",
    correct_answer: Optional[str] = None,
    context: Optional[
        Dict[str, Any]
    ] = None
) -> Dict[str, Any]:

    result = generate_solution(
        question=question,
        correct_answer=correct_answer,
        language=language,
        context=context
    )

    return {
        "question":
            result["question"],

        "language":
            result["language"],

        "steps":
            result["steps"],

        "finalAnswer":
            result.get(
                "finalAnswer"
            ),

        "supported":
            result["supported"],

        "method":
            result["method"]
    }
