import json
from pathlib import Path
from typing import Any, Dict, List, Optional


# ============================================================
# PROJECT DIRECTORIES
# ============================================================

PROJECT_ROOT = (
    Path(__file__)
    .resolve()
    .parent
    .parent
)

DATA_DIR = PROJECT_ROOT / "data"
LESSON_DATA_DIR = DATA_DIR / "lesson_data"
QUESTION_DATA_DIR = DATA_DIR / "question_data"
TOPIC_DATA_DIR = DATA_DIR / "topic_data"


# ============================================================
# NORMALIZATION HELPERS
# ============================================================

def _normalize_language(language: Optional[str]) -> str:
    if not language:
        return "en"

    value = str(language).strip().lower()

    if value in {"si", "sinhala", "sin"}:
        return "si"

    return "en"


def _language_folder(language: Optional[str]) -> str:
    return (
        "sinhala"
        if _normalize_language(language) == "si"
        else "english"
    )


def _normalize_subject(subject: Optional[str]) -> str:
    return str(subject or "algebra").strip().lower()


def _normalize_grade(grade: int) -> int:
    try:
        value = int(grade)
    except (TypeError, ValueError) as exc:
        raise ValueError("Grade must be a valid integer.") from exc

    if value < 6 or value > 11:
        raise ValueError("Grade must be between 6 and 11.")

    return value


def _same_id(left: Any, right: Any) -> bool:
    return (
        str(left or "").strip().lower()
        == str(right or "").strip().lower()
    )


# ============================================================
# BASIC JSON I/O
# ============================================================

def load_json(file_path: Path) -> Any:
    if not file_path.exists():
        raise FileNotFoundError(
            f"Data file not found: {file_path}"
        )

    try:
        with file_path.open("r", encoding="utf-8") as file:
            return json.load(file)
    except json.JSONDecodeError as exc:
        raise ValueError(
            f"Invalid JSON file: {file_path}. {exc}"
        ) from exc


def save_json(file_path: Path, data: Any) -> None:
    file_path.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with file_path.open("w", encoding="utf-8") as file:
        json.dump(
            data,
            file,
            ensure_ascii=False,
            indent=2
        )


# ============================================================
# TOPIC DATA
# ============================================================

def load_topic_data(
    subject: str,
    grade: int,
    topic: Optional[str] = None
) -> Dict[str, Any]:
    """
    Load the grade-level topic map.

    Expected structure:

    {
        "grade": 7,
        "topicId": "algebra",
        "lessons": [
            {
                "lessonId": "...",
                "subtopics": [...]
            }
        ]
    }
    """

    subject_name = _normalize_subject(subject)
    grade_value = _normalize_grade(grade)

    file_path = (
        TOPIC_DATA_DIR
        / subject_name
        / f"grade_{grade_value}.json"
    )

    if not file_path.exists():
        return {
            "grade": grade_value,
            "subjectId": "mathematics",
            "subject": "Mathematics",
            "topicId": topic,
            "topic": topic,
            "lessons": []
        }

    data = load_json(file_path)

    if isinstance(data, dict):
        return data

    if isinstance(data, list):
        return {
            "grade": grade_value,
            "topicId": topic,
            "topic": topic,
            "lessons": data
        }

    return {
        "grade": grade_value,
        "topicId": topic,
        "topic": topic,
        "lessons": []
    }


def load_topic(
    subject: str,
    grade: int
) -> Dict[str, Any]:
    return load_topic_data(
        subject=subject,
        grade=grade
    )


def list_topic_lessons(
    subject: str,
    grade: int
) -> List[Dict[str, Any]]:
    """
    Return lesson definitions from topic_data.
    This works even when a physical lesson folder is
    not present yet.
    """

    data = load_topic_data(
        subject=subject,
        grade=grade
    )

    lessons = data.get("lessons", [])

    if not isinstance(lessons, list):
        return []

    return [
        lesson
        for lesson in lessons
        if isinstance(lesson, dict)
    ]


def get_subtopics(
    subject: str,
    grade: int,
    topic_id: Optional[str] = None
) -> List[Dict[str, Any]]:
    """
    Collect subtopics from all lessons in topic_data.

    Each returned subtopic also contains:
    - lessonId
    - lessonTitle
    """

    data = load_topic_data(
        subject=subject,
        grade=grade,
        topic=topic_id
    )

    lessons = data.get("lessons", [])

    if not isinstance(lessons, list):
        return []

    results: List[Dict[str, Any]] = []

    for lesson in lessons:
        if not isinstance(lesson, dict):
            continue

        lesson_id = lesson.get("lessonId")
        lesson_title = lesson.get("lessonTitle")

        subtopics = lesson.get("subtopics", [])

        if not isinstance(subtopics, list):
            continue

        for subtopic in subtopics:
            if not isinstance(subtopic, dict):
                continue

            item = dict(subtopic)
            item["lessonId"] = lesson_id
            item["lessonTitle"] = lesson_title
            results.append(item)

    return results


def find_subtopic(
    subject: str,
    grade: int,
    subtopic_id: str
) -> Optional[Dict[str, Any]]:
    for subtopic in get_subtopics(
        subject=subject,
        grade=grade
    ):
        if _same_id(
            subtopic.get("id"),
            subtopic_id
        ):
            return subtopic

    return None


def get_subtopic_name(
    subject: str,
    grade: int,
    subtopic_id: str
) -> str:
    subtopic = find_subtopic(
        subject=subject,
        grade=grade,
        subtopic_id=subtopic_id
    )

    if not subtopic:
        return "Unknown Subtopic"

    return (
        subtopic.get("name")
        or "Unknown Subtopic"
    )


# ============================================================
# LESSON DATA
# ============================================================

def _lesson_dir(
    subject: str,
    grade: int,
    lesson_id: str
) -> Path:
    """
    Resolve the logical lessonId from topic_data to the actual
    physical lesson folder.

    Example:
        alg-g6-lesson-01 -> lesson_01
        alg-g7-lesson-01 -> lesson_01
        alg-g10-lesson-05 -> lesson_05

    If the exact lessonId folder already exists, it is used.
    """

    subject_name = _normalize_subject(subject)
    grade_value = _normalize_grade(grade)

    grade_dir = (
        LESSON_DATA_DIR
        / subject_name
        / f"grade_{grade_value}"
    )

    requested = str(lesson_id).strip()

    # 1. Exact logical ID folder
    exact_path = grade_dir / requested
    if exact_path.is_dir():
        return exact_path

    # 2. Convert alg-gX-lesson-NN -> lesson_NN
    marker = "-lesson-"
    if marker in requested:
        suffix = requested.split(marker, 1)[1]
        physical_path = grade_dir / f"lesson_{suffix}"

        if physical_path.is_dir():
            return physical_path

    # 3. Search physical lesson folders by metadata/slides lessonId
    #    in case the naming convention differs.
    if grade_dir.exists():
        for path in grade_dir.iterdir():
            if not path.is_dir():
                continue

            metadata_path = path / "metadata.json"

            if metadata_path.exists():
                try:
                    metadata = load_json(metadata_path)
                except (FileNotFoundError, ValueError):
                    metadata = {}

                metadata_id = (
                    metadata.get("lessonId")
                    or metadata.get("lesson_id")
                )

                if _same_id(metadata_id, requested):
                    return path

            # Fallback: inspect English/Sinhala slides metadata
            for language_folder in ("english", "sinhala"):
                slides_path = (
                    path
                    / language_folder
                    / "slides.json"
                )

                if not slides_path.exists():
                    continue

                try:
                    slides = load_json(slides_path)
                except (FileNotFoundError, ValueError):
                    continue

                if isinstance(slides, dict):
                    slide_lesson_id = slides.get("lessonId")
                    if _same_id(slide_lesson_id, requested):
                        return path

    # Return the logical path so load_json raises a useful error
    return exact_path


def load_lesson(
    subject: str,
    topic: str,
    grade: int,
    lesson_id: str,
    language: str = "en"
) -> Dict[str, Any]:
    """
    Load English or Sinhala slides.json for a lesson.

    The 'topic' argument is kept for API compatibility;
    the actual physical path is based on subject/grade/lesson_id.
    """

    del topic  # topic is represented by the directory structure

    file_path = (
        _lesson_dir(
            subject=subject,
            grade=grade,
            lesson_id=lesson_id
        )
        / _language_folder(language)
        / "slides.json"
    )

    return load_json(file_path)


def load_lesson_metadata(
    subject: str,
    grade: int,
    lesson_id: str
) -> Dict[str, Any]:
    file_path = (
        _lesson_dir(
            subject=subject,
            grade=grade,
            lesson_id=lesson_id
        )
        / "metadata.json"
    )

    return load_json(file_path)


def load_bilingual_lesson(
    subject: str,
    grade: int,
    lesson_id: str
) -> Dict[str, Any]:
    metadata: Dict[str, Any]

    try:
        metadata = load_lesson_metadata(
            subject=subject,
            grade=grade,
            lesson_id=lesson_id
        )
    except FileNotFoundError:
        metadata = {
            "lessonId": lesson_id,
            "grade": grade,
            "subject": "Mathematics"
        }

    topic = (
        metadata.get("topicId")
        or metadata.get("topic")
        or "algebra"
    )

    english = load_lesson(
        subject=subject,
        topic=str(topic),
        grade=grade,
        lesson_id=lesson_id,
        language="en"
    )

    sinhala = load_lesson(
        subject=subject,
        topic=str(topic),
        grade=grade,
        lesson_id=lesson_id,
        language="si"
    )

    return {
        "metadata": metadata,
        "english": english,
        "sinhala": sinhala
    }


def list_lessons(
    subject: str,
    grade: int
) -> List[str]:
    """
    Merge lesson IDs from:
    1. topic_data
    2. physical lesson_data folders

    This makes the loader data-driven even if a lesson
    folder has not yet been created.
    """

    logical_lessons = [
        str(lesson.get("lessonId"))
        for lesson in list_topic_lessons(
            subject=subject,
            grade=grade
        )
        if lesson.get("lessonId")
    ]

    # If topic_data contains lessons, use those as the canonical IDs.
    # This avoids duplicate names such as:
    #   alg-g9-lesson-01
    #   lesson_01
    if logical_lessons:
        return logical_lessons

    # Fallback to physical folders if topic_data has no lesson map.
    grade_dir = (
        LESSON_DATA_DIR
        / _normalize_subject(subject)
        / f"grade_{_normalize_grade(grade)}"
    )

    if not grade_dir.exists():
        return []

    return sorted(
        path.name
        for path in grade_dir.iterdir()
        if path.is_dir()
    )


def find_lesson_for_subtopic(
    subject: str,
    grade: int,
    subtopic_id: str
) -> Optional[str]:
    """
    Resolve subtopic -> lessonId using topic_data first.
    This is more reliable than scanning slide files.
    """

    subtopic = find_subtopic(
        subject=subject,
        grade=grade,
        subtopic_id=subtopic_id
    )

    if subtopic:
        lesson_id = subtopic.get("lessonId")
        if lesson_id:
            return str(lesson_id)

    # Fallback: scan physical lesson files if topic_data
    # does not contain the subtopic.
    for lesson_id in list_lessons(
        subject=subject,
        grade=grade
    ):
        for language in ("en", "si"):
            try:
                lesson = load_lesson(
                    subject=subject,
                    topic="",
                    grade=grade,
                    lesson_id=lesson_id,
                    language=language
                )
            except (FileNotFoundError, ValueError):
                continue

            for slide in lesson.get("slides", []):
                if not isinstance(slide, dict):
                    continue

                if _same_id(
                    slide.get("subtopicId"),
                    subtopic_id
                ):
                    return lesson_id

    return None


def find_relevant_slide(
    lesson: Dict[str, Any],
    subtopic_id: Optional[str] = None,
    question: Optional[str] = None
) -> Optional[Dict[str, Any]]:
    """
    Find a slide using:
    1. exact subtopicId
    2. keyword matching against title/content/question
    """

    slides = lesson.get("slides", [])

    if not isinstance(slides, list):
        return None

    if subtopic_id:
        exact_matches = [
            slide
            for slide in slides
            if isinstance(slide, dict)
            and _same_id(
                slide.get("subtopicId"),
                subtopic_id
            )
        ]

        # Prefer concept/example/practice over section/title
        preferred_types = {
            "concept": 0,
            "example": 1,
            "practice": 2,
            "activity": 3,
            "review": 4,
            "section": 5,
            "summary": 6,
        }

        if exact_matches:
            exact_matches.sort(
                key=lambda slide: preferred_types.get(
                    slide.get("slideType"),
                    99
                )
            )

            # If question is present, try keyword matching
            # inside exact subtopic slides first.
            if question:
                keyword_match = _best_keyword_slide(
                    exact_matches,
                    question
                )
                if keyword_match:
                    return keyword_match

            return exact_matches[0]

    if question:
        return _best_keyword_slide(
            [
                slide
                for slide in slides
                if isinstance(slide, dict)
            ],
            question
        )

    return None


def _best_keyword_slide(
    slides: List[Dict[str, Any]],
    question: str
) -> Optional[Dict[str, Any]]:
    stop_words = {
        "what", "which", "where", "when", "why", "how",
        "the", "and", "are", "is", "in", "of", "to",
        "a", "an", "for", "on", "with", "does", "do",
        "me", "eka", "mokak", "kavadada", "kohomada"
    }

    words = {
        word.lower().strip(".,!?;:()[]{}")
        for word in str(question).split()
        if len(
            word.strip(".,!?;:()[]{}")
        ) > 2
    }

    words -= stop_words

    if not words:
        return None

    best_slide = None
    best_score = 0

    for slide in slides:
        searchable_parts = [
            slide.get("title", ""),
            slide.get("content", ""),
            slide.get("question", ""),
            slide.get("instruction", ""),
        ]

        points = slide.get("points", [])
        if isinstance(points, list):
            searchable_parts.extend(points)

        searchable = " ".join(
            str(value)
            for value in searchable_parts
            if value is not None
        ).lower()

        score = sum(
            1
            for word in words
            if word in searchable
        )

        if score > best_score:
            best_score = score
            best_slide = slide

    return best_slide


# ============================================================
# QUESTION DATA
# ============================================================

def _all_question_files(
    subject: str,
    grade: int
) -> List[Path]:
    grade_dir = (
        QUESTION_DATA_DIR
        / _normalize_subject(subject)
        / f"grade_{_normalize_grade(grade)}"
    )

    if not grade_dir.exists():
        return []

    return sorted(
        grade_dir.rglob("questions.json")
    )


def load_questions(
    subject: str,
    grade: int,
    topic: Optional[str] = None,
    lesson_id: Optional[str] = None,
    subtopic_id: Optional[str] = None,
    language: str = "en"
) -> List[Dict[str, Any]]:
    """
    Discover every questions.json under a grade and
    filter using the actual fields stored in each question.

    Works with:
    - grade-level questions.json
    - lesson-level questions.json
    - topic-level questions.json
    - English/Sinhala
    """

    grade_value = _normalize_grade(grade)
    language_value = _normalize_language(language)

    collected: List[Dict[str, Any]] = []

    for file_path in _all_question_files(
        subject=subject,
        grade=grade_value
    ):
        try:
            data = load_json(file_path)
        except (FileNotFoundError, ValueError):
            continue

        if isinstance(data, dict):
            questions = data.get("questions", [])

            root_language = data.get("language")
            if root_language and (
                _normalize_language(root_language)
                != language_value
            ):
                continue

        elif isinstance(data, list):
            questions = data

        else:
            continue

        if not isinstance(questions, list):
            continue

        for question in questions:
            if not isinstance(question, dict):
                continue

            question_grade = question.get(
                "grade",
                grade_value
            )

            try:
                if int(question_grade) != grade_value:
                    continue
            except (TypeError, ValueError):
                continue

            question_language = question.get("language")
            if question_language:
                if (
                    _normalize_language(question_language)
                    != language_value
                ):
                    continue

            if topic and not _same_id(
                question.get("topicId"),
                topic
            ):
                continue

            if lesson_id and not _same_id(
                question.get("lessonId"),
                lesson_id
            ):
                continue

            if subtopic_id and not _same_id(
                question.get("subtopicId"),
                subtopic_id
            ):
                continue

            collected.append(question)

    # Remove duplicate IDs while preserving order
    unique_questions: List[Dict[str, Any]] = []
    seen_ids = set()

    for question in collected:
        question_id = question.get("questionId")

        if question_id:
            if question_id in seen_ids:
                continue
            seen_ids.add(question_id)

        unique_questions.append(question)

    return unique_questions


def load_questions_all_languages(
    subject: str,
    grade: int,
    topic: Optional[str] = None,
    lesson_id: Optional[str] = None,
    subtopic_id: Optional[str] = None
) -> Dict[str, List[Dict[str, Any]]]:
    return {
        "en": load_questions(
            subject=subject,
            grade=grade,
            topic=topic,
            lesson_id=lesson_id,
            subtopic_id=subtopic_id,
            language="en"
        ),
        "si": load_questions(
            subject=subject,
            grade=grade,
            topic=topic,
            lesson_id=lesson_id,
            subtopic_id=subtopic_id,
            language="si"
        )
    }


def load_question_by_id(
    subject: str,
    grade: int,
    question_id: str,
    topic: Optional[str] = None,
    lesson_id: Optional[str] = None,
    subtopic_id: Optional[str] = None,
    language: str = "en"
) -> Optional[Dict[str, Any]]:
    questions = load_questions(
        subject=subject,
        grade=grade,
        topic=topic,
        lesson_id=lesson_id,
        subtopic_id=subtopic_id,
        language=language
    )

    for question in questions:
        if _same_id(
            question.get("questionId"),
            question_id
        ):
            return question

    return None


def find_question_by_text(
    subject: str,
    grade: int,
    question_text: str,
    topic: Optional[str] = None,
    lesson_id: Optional[str] = None,
    subtopic_id: Optional[str] = None,
    language: str = "en"
) -> Optional[Dict[str, Any]]:
    """
    Find a question using its exact normalized question text.

    This lets Tutor resolve questionId automatically when the
    client sends the question text but no questionId.
    """

    if not question_text or not str(question_text).strip():
        return None

    target = " ".join(
        str(question_text).strip().lower().split()
    )

    questions = load_questions(
        subject=subject,
        grade=grade,
        topic=topic,
        lesson_id=lesson_id,
        subtopic_id=subtopic_id,
        language=language
    )

    for question in questions:
        candidate = " ".join(
            str(
                question.get(
                    "questionText",
                    ""
                )
            ).strip().lower().split()
        )

        if candidate == target:
            return question

    return None


def find_question_across_grades(
    subject: str,
    question_id: str,
    language: str = "en",
    min_grade: int = 6,
    max_grade: int = 11
) -> Optional[Dict[str, Any]]:
    for grade in range(
        _normalize_grade(min_grade),
        int(max_grade) + 1
    ):
        question = load_question_by_id(
            subject=subject,
            grade=grade,
            question_id=question_id,
            language=language
        )

        if question:
            return question

    return None


# ============================================================
# DATA RELATIONSHIPS
# ============================================================

def get_lesson_for_question(
    subject: str,
    grade: int,
    question: Dict[str, Any]
) -> Optional[str]:
    lesson_id = question.get("lessonId")

    if lesson_id:
        return str(lesson_id)

    subtopic_id = question.get("subtopicId")

    if subtopic_id:
        return find_lesson_for_subtopic(
            subject=subject,
            grade=grade,
            subtopic_id=subtopic_id
        )

    return None


def build_learning_context(
    subject: str,
    grade: int,
    language: str = "en",
    topic_id: Optional[str] = None,
    subtopic_id: Optional[str] = None,
    lesson_id: Optional[str] = None,
    question_id: Optional[str] = None,
    question_text: Optional[str] = None
) -> Dict[str, Any]:
    """
    Build the complete relationship:

        topic_data
            ↓
        subtopic
            ↓
        lesson
            ↓
        slides
            ↓
        question_data
    """

    grade_value = _normalize_grade(grade)
    language_value = _normalize_language(language)

    topic_data = load_topic_data(
        subject=subject,
        grade=grade_value,
        topic=topic_id
    )

    question = None

    # --------------------------------------------------------
    # Find question first if provided
    # --------------------------------------------------------

    if question_id:
        question = load_question_by_id(
            subject=subject,
            grade=grade_value,
            question_id=question_id,
            topic=topic_id,
            lesson_id=lesson_id,
            subtopic_id=subtopic_id,
            language=language_value
        )

    # If there is no questionId, resolve the question from
    # its exact question text.
    if question is None and question_text:
        question = find_question_by_text(
            subject=subject,
            grade=grade_value,
            question_text=question_text,
            topic=topic_id,
            lesson_id=lesson_id,
            subtopic_id=subtopic_id,
            language=language_value
        )

    if question:
        # Use the actual question data as the source of truth.
        question_id = question.get("questionId") or question_id

        topic_id = topic_id or question.get("topicId")

        subtopic_id = (
            subtopic_id
            or question.get("subtopicId")
        )

        lesson_id = (
            lesson_id
            or question.get("lessonId")
            or get_lesson_for_question(
                subject=subject,
                grade=grade_value,
                question=question
            )
        )

    # --------------------------------------------------------
    # Resolve subtopic
    # --------------------------------------------------------

    subtopic = None

    if subtopic_id:
        subtopic = find_subtopic(
            subject=subject,
            grade=grade_value,
            subtopic_id=subtopic_id
        )

        if subtopic and not lesson_id:
            lesson_id = subtopic.get("lessonId")

    # --------------------------------------------------------
    # Resolve lesson from subtopic if still missing
    # --------------------------------------------------------

    if not lesson_id and subtopic_id:
        lesson_id = find_lesson_for_subtopic(
            subject=subject,
            grade=grade_value,
            subtopic_id=subtopic_id
        )

    # --------------------------------------------------------
    # Load lesson
    # --------------------------------------------------------

    lesson = None
    lesson_metadata = None

    if lesson_id:
        try:
            lesson = load_lesson(
                subject=subject,
                topic=topic_id or "algebra",
                grade=grade_value,
                lesson_id=str(lesson_id),
                language=language_value
            )

            try:
                lesson_metadata = load_lesson_metadata(
                    subject=subject,
                    grade=grade_value,
                    lesson_id=str(lesson_id)
                )
            except FileNotFoundError:
                lesson_metadata = None

        except (FileNotFoundError, ValueError):
            lesson = None
            lesson_metadata = None

    return {
        "grade": grade_value,
        "language": language_value,
        "topicId": topic_id,
        "topicData": topic_data,
        "subtopicId": subtopic_id,
        "subtopic": subtopic,
        "lessonId": lesson_id,
        "lessonMetadata": lesson_metadata,
        "lesson": lesson,
        "questionId": question_id,
        "question": question
    }


# ============================================================
# DATA CHECKS
# ============================================================

def data_file_exists(
    file_path: Path
) -> bool:
    return file_path.exists()


def get_data_summary(
    subject: str = "algebra"
) -> Dict[str, Any]:
    """
    Produce a safe summary of Grade 6-11 data.

    Note:
    lessons are reported from both topic_data and physical folders,
    while question counts come from the actual question loader.
    """

    subject_name = _normalize_subject(subject)

    summary: Dict[str, Any] = {
        "subject": subject_name,
        "grades": {}
    }

    for grade in range(6, 12):
        lessons = list_lessons(
            subject=subject_name,
            grade=grade
        )

        subtopics = get_subtopics(
            subject=subject_name,
            grade=grade
        )

        english_questions = load_questions(
            subject=subject_name,
            grade=grade,
            language="en"
        )

        sinhala_questions = load_questions(
            subject=subject_name,
            grade=grade,
            language="si"
        )

        topic_file = (
            TOPIC_DATA_DIR
            / subject_name
            / f"grade_{grade}.json"
        )

        summary["grades"][str(grade)] = {
            "lessons": lessons,
            "subtopics": len(subtopics),
            "questions": {
                "en": len(english_questions),
                "si": len(sinhala_questions)
            },
            "topicDataExists": topic_file.exists()
        }

    return summary