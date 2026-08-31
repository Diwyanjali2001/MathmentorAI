import json
from pathlib import Path


# ============================================================
# BASE PATH
# ============================================================

BASE_DIR = Path(__file__).resolve().parent.parent

LESSON_DATA_DIR = BASE_DIR / "data" / "lesson_data"


# ============================================================
# HELPERS
# ============================================================

def load_json(file_path: Path):
    """
    Load JSON file safely.
    """

    if not file_path.exists():
        return None

    try:
        with open(file_path, "r", encoding="utf-8") as file:
            return json.load(file)

    except (json.JSONDecodeError, OSError) as error:
        print(f"Failed to load JSON: {file_path}")
        print(error)
        return None


# ============================================================
# GET ALL LESSONS
# ============================================================

def get_all_lessons(language="english", grade=None, topic=None):
    """
    Return all available lessons.

    Optional filters:
        grade
        topic
        language
    """

    lessons = []

    if not LESSON_DATA_DIR.exists():
        return lessons

    # --------------------------------------------------------
    # Topic folders
    # Example:
    # data/lesson_data/algebra
    # data/lesson_data/geometry
    # --------------------------------------------------------

    topic_directories = [
        directory
        for directory in LESSON_DATA_DIR.iterdir()
        if directory.is_dir()
    ]

    # Filter topic if provided
    if topic:
        topic_directories = [
            directory
            for directory in topic_directories
            if directory.name.lower() == topic.lower()
        ]

    for topic_directory in sorted(topic_directories):

        # ----------------------------------------------------
        # Grade folders
        # Example:
        # grade_6
        # grade_7
        # ...
        # grade_11
        # ----------------------------------------------------

        grade_directories = [
            directory
            for directory in topic_directory.iterdir()
            if directory.is_dir()
        ]

        # Filter grade if provided
        if grade is not None:

            grade_name = f"grade_{grade}"

            grade_directories = [
                directory
                for directory in grade_directories
                if directory.name.lower() == grade_name.lower()
            ]

        for grade_directory in sorted(grade_directories):

            # ------------------------------------------------
            # Lesson folders
            # Example:
            # lesson_01
            # lesson_02
            # ------------------------------------------------

            lesson_directories = [
                directory
                for directory in grade_directory.iterdir()
                if directory.is_dir()
            ]

            for lesson_directory in sorted(lesson_directories):

                metadata_path = (
                    lesson_directory / "metadata.json"
                )

                slides_path = (
                    lesson_directory
                    / language.lower()
                    / "slides.json"
                )

                metadata = load_json(metadata_path)

                # If language slides don't exist,
                # skip this lesson.
                if not slides_path.exists():
                    continue

                # ------------------------------------------------
                # Basic lesson information
                # ------------------------------------------------

                lesson = {
                    "lessonId": lesson_directory.name,
                    "topic": topic_directory.name,
                    "grade": int(
                        grade_directory.name.replace(
                            "grade_",
                            ""
                        )
                    ),
                    "language": language.lower(),
                    "metadata": metadata,
                }

                lessons.append(lesson)

    return lessons


# ============================================================
# GET SINGLE LESSON
# ============================================================

def get_lesson(
    grade,
    topic,
    lesson_id,
    language="english"
):
    """
    Get complete lesson content.
    """

    lesson_directory = (
        LESSON_DATA_DIR
        / topic
        / f"grade_{grade}"
        / lesson_id
    )

    if not lesson_directory.exists():
        return None

    # --------------------------------------------------------
    # Metadata
    # --------------------------------------------------------

    metadata_path = lesson_directory / "metadata.json"

    metadata = load_json(metadata_path)

    # --------------------------------------------------------
    # Slides
    # --------------------------------------------------------

    language_directory = (
        lesson_directory / language.lower()
    )

    slides_path = (
        language_directory / "slides.json"
    )

    slides = load_json(slides_path)

    if slides is None:
        return None

    # --------------------------------------------------------
    # Return complete lesson
    # --------------------------------------------------------

    return {
        "lessonId": lesson_id,
        "topic": topic,
        "grade": int(grade),
        "language": language.lower(),
        "metadata": metadata,
        "slides": slides,
    }