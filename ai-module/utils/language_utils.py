import re
from typing import Optional


SINHALA_UNICODE_PATTERN = re.compile(
    r"[\u0D80-\u0DFF]"
)


# ============================================================
# NORMALIZE LANGUAGE CODE
# ============================================================

def normalize_language_code(
    language: Optional[str]
) -> str:

    if not language:
        return "en"

    value = (
        str(language)
        .strip()
        .lower()
    )

    if value in (
        "si",
        "sin",
        "sinhala"
    ):
        return "si"

    return "en"


# ============================================================
# CHECK SINHALA TEXT
# ============================================================

def contains_sinhala(
    text: str
) -> bool:

    if not text:
        return False

    return bool(
        SINHALA_UNICODE_PATTERN.search(
            str(text)
        )
    )


# ============================================================
# CHECK ENGLISH TEXT
# ============================================================

def contains_english(
    text: str
) -> bool:

    if not text:
        return False

    return bool(
        re.search(
            r"[A-Za-z]",
            str(text)
        )
    )


# ============================================================
# DETECT LANGUAGE
# ============================================================

def detect_language(
    text: str
) -> str:

    if not text or not text.strip():
        return "en"

    if contains_sinhala(text):
        return "si"

    return "en"


# ============================================================
# GET LANGUAGE FOLDER
# ============================================================

def get_language_folder(
    language: Optional[str]
) -> str:

    code = normalize_language_code(
        language
    )

    if code == "si":
        return "sinhala"

    return "english"


# ============================================================
# GET LANGUAGE FILE NAME
# ============================================================

def get_language_file_name(
    language: Optional[str]
) -> str:

    folder = get_language_folder(
        language
    )

    return (
        "slides.json"
    )