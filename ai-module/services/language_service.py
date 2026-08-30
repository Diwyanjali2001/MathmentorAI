from typing import Any, Dict, List, Optional


# ============================================================
# SUPPORTED LANGUAGES
# ============================================================

SUPPORTED_LANGUAGES = {
    "en": "English",
    "si": "Sinhala"
}


# ============================================================
# LANGUAGE ALIASES
# ============================================================

LANGUAGE_ALIASES = {
    "en": "en",
    "eng": "en",
    "english": "en",

    "si": "si",
    "sin": "si",
    "sinhala": "si"
}


# ============================================================
# LANGUAGE MESSAGES
# ============================================================

LANGUAGE_MESSAGES = {
    "en": {
        "switch":
            "Language changed to English.",

        "unsupported":
            "Unsupported language. English will be used.",

        "lesson_not_found":
            "The requested lesson is not available "
            "in this language."
    },

    "si": {
        "switch":
            "භාෂාව සිංහලට මාරු කරන ලදී.",

        "unsupported":
            "සහාය නොදක්වන භාෂාවකි. "
            "ඉංග්‍රීසි භාවිතා කරනු ලැබේ.",

        "lesson_not_found":
            "තෝරාගත් භාෂාවෙන් මෙම පාඩම ලබාගත නොහැක."
    }
}


# ============================================================
# NORMALIZE LANGUAGE
# ============================================================

def normalize_language(
    language: Optional[str]
) -> str:

    if not language:
        return "en"

    value = (
        str(language)
        .strip()
        .lower()
    )

    return LANGUAGE_ALIASES.get(
        value,
        "en"
    )


# ============================================================
# CHECK SUPPORTED LANGUAGE
# ============================================================

def is_supported_language(
    language: Optional[str]
) -> bool:

    if not language:
        return False

    value = (
        str(language)
        .strip()
        .lower()
    )

    return value in LANGUAGE_ALIASES


# ============================================================
# GET LANGUAGE NAME
# ============================================================

def get_language_name(
    language: Optional[str]
) -> str:

    code = normalize_language(
        language
    )

    return SUPPORTED_LANGUAGES[
        code
    ]


# ============================================================
# GET LANGUAGE MESSAGE
# ============================================================

def get_language_message(
    key: str,
    language: Optional[str] = "en"
) -> str:

    code = normalize_language(
        language
    )

    return LANGUAGE_MESSAGES[
        code
    ].get(
        key,
        ""
    )


# ============================================================
# GET AVAILABLE LANGUAGES
# ============================================================

def get_available_languages() -> List[Dict[str, str]]:

    return [
        {
            "code": code,
            "name": name
        }
        for code, name
        in SUPPORTED_LANGUAGES.items()
    ]


# ============================================================
# SELECT LESSON LANGUAGE
# ============================================================

def select_lesson_language(
    lesson_content: Dict[str, Any],
    requested_language: Optional[str] = "en"
) -> Dict[str, Any]:

    if not lesson_content:
        raise ValueError(
            "Lesson content is required."
        )

    language = normalize_language(
        requested_language
    )

    # Direct language code
    if language in lesson_content:

        content = lesson_content[
            language
        ]

        if content is not None:

            return {
                "language": language,
                "content": content,
                "fallback": False
            }

    # Full language names
    if language == "en":

        content = lesson_content.get(
            "english"
        )

        if content is not None:

            return {
                "language": "en",
                "content": content,
                "fallback": False
            }

    if language == "si":

        content = lesson_content.get(
            "sinhala"
        )

        if content is not None:

            return {
                "language": "si",
                "content": content,
                "fallback": False
            }

    # Sinhala unavailable -> English fallback
    english_content = lesson_content.get(
        "english",
        lesson_content.get(
            "en"
        )
    )

    if english_content is not None:

        return {
            "language": "en",
            "content": english_content,
            "fallback": True
        }

    raise ValueError(
        get_language_message(
            "lesson_not_found",
            language
        )
    )


# ============================================================
# SELECT SLIDES
# ============================================================

def select_slides(
    lesson: Dict[str, Any],
    language: Optional[str] = "en"
) -> List[Dict[str, Any]]:

    if not lesson:
        return []

    selected_language = normalize_language(
        language
    )

    # Already localized lesson
    if lesson.get(
        "language"
    ):

        lesson_language = normalize_language(
            lesson.get(
                "language"
            )
        )

        if lesson_language == selected_language:

            slides = lesson.get(
                "slides",
                []
            )

            return (
                slides
                if isinstance(
                    slides,
                    list
                )
                else []
            )

    # Full language names
    language_key = (
        "english"
        if selected_language == "en"
        else "sinhala"
    )

    localized = lesson.get(
        language_key
    )

    if isinstance(
        localized,
        dict
    ):

        slides = localized.get(
            "slides",
            []
        )

        return (
            slides
            if isinstance(
                slides,
                list
            )
            else []
        )

    # Language codes
    localized = lesson.get(
        selected_language
    )

    if isinstance(
        localized,
        dict
    ):

        slides = localized.get(
            "slides",
            []
        )

        return (
            slides
            if isinstance(
                slides,
                list
            )
            else []
        )

    # Fallback to English
    if selected_language != "en":

        english = lesson.get(
            "english",
            lesson.get(
                "en"
            )
        )

        if isinstance(
            english,
            dict
        ):

            slides = english.get(
                "slides",
                []
            )

            return (
                slides
                if isinstance(
                    slides,
                    list
                )
                else []
            )

    return []


# ============================================================
# SELECT SUBTOPICS
# ============================================================

def select_subtopics(
    lesson: Dict[str, Any],
    language: Optional[str] = "en"
) -> List[Dict[str, Any]]:

    if not lesson:
        return []

    selected_language = normalize_language(
        language
    )

    if lesson.get(
        "language"
    ):

        lesson_language = normalize_language(
            lesson.get(
                "language"
            )
        )

        if lesson_language == selected_language:

            subtopics = lesson.get(
                "subtopics",
                []
            )

            return (
                subtopics
                if isinstance(
                    subtopics,
                    list
                )
                else []
            )

    language_key = (
        "english"
        if selected_language == "en"
        else "sinhala"
    )

    localized = lesson.get(
        language_key
    )

    if isinstance(
        localized,
        dict
    ):

        subtopics = localized.get(
            "subtopics",
            []
        )

        return (
            subtopics
            if isinstance(
                subtopics,
                list
            )
            else []
        )

    return []


# ============================================================
# LANGUAGE SERVICE CLASS
# ============================================================

class LanguageService:

    @staticmethod
    def normalize(
        language: Optional[str]
    ) -> str:

        return normalize_language(
            language
        )

    @staticmethod
    def supported(
        language: Optional[str]
    ) -> bool:

        return is_supported_language(
            language
        )

    @staticmethod
    def lesson_content(
        lesson: Dict[str, Any],
        language: Optional[str] = "en"
    ) -> Dict[str, Any]:

        return select_lesson_language(
            lesson,
            language
        )

    @staticmethod
    def slides(
        lesson: Dict[str, Any],
        language: Optional[str] = "en"
    ) -> List[Dict[str, Any]]:

        return select_slides(
            lesson,
            language
        )

    @staticmethod
    def subtopics(
        lesson: Dict[str, Any],
        language: Optional[str] = "en"
    ) -> List[Dict[str, Any]]:

        return select_subtopics(
            lesson,
            language
        )

    @staticmethod
    def available_languages(
    ) -> List[Dict[str, str]]:

        return get_available_languages()


language_service = LanguageService()
