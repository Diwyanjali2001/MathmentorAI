import os

from dotenv import load_dotenv


load_dotenv()


class Settings:

    # =========================================================
    # APPLICATION
    # =========================================================

    APP_NAME = os.getenv(
        "APP_NAME",
        "MathMentor AI Module"
    )

    APP_ENV = os.getenv(
        "APP_ENV",
        "development"
    )

    APP_HOST = os.getenv(
        "APP_HOST",
        "0.0.0.0"
    )

    APP_PORT = int(
        os.getenv(
            "APP_PORT",
            "5000"
        )
    )


    # =========================================================
    # SPRING BOOT BACKEND
    # =========================================================

    SPRING_BOOT_BASE_URL = os.getenv(
        "SPRING_BOOT_BASE_URL",
        "http://localhost:8080"
    )


    # =========================================================
    # AI
    # =========================================================

    AI_DEFAULT_LANGUAGE = os.getenv(
        "AI_DEFAULT_LANGUAGE",
        "en"
    )

    AI_CONFIDENCE_THRESHOLD = float(
        os.getenv(
            "AI_CONFIDENCE_THRESHOLD",
            "0.60"
        )
    )


    # =========================================================
    # PERFORMANCE / WEAKNESS
    # =========================================================

    WEAK_SCORE_THRESHOLD = float(
        os.getenv(
            "WEAK_SCORE_THRESHOLD",
            "60"
        )
    )

    EXCELLENT_SCORE_THRESHOLD = float(
        os.getenv(
            "EXCELLENT_SCORE_THRESHOLD",
            "70"
        )
    )


    # =========================================================
    # MIXED QUIZ
    # =========================================================

    MIXED_QUIZ_DEFAULT_COUNT = int(
        os.getenv(
            "MIXED_QUIZ_DEFAULT_COUNT",
            "10"
        )
    )

    MIXED_QUIZ_MAX_COUNT = int(
        os.getenv(
            "MIXED_QUIZ_MAX_COUNT",
            "30"
        )
    )


settings = Settings()