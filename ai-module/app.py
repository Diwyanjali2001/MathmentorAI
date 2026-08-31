from flask import Flask, jsonify
from flask_cors import CORS
from config.settings import settings


# ============================================================
# APPLICATION FACTORY
# ============================================================

def create_app() -> Flask:
    """
    Create and configure the MathMentor AI Flask application.
    """

    app = Flask(__name__)

    # ========================================================
    # BASIC FLASK CONFIGURATION
    # ========================================================

    app.config["JSON_SORT_KEYS"] = False

    # ========================================================
    # CORS
    # ========================================================

    CORS(
        app,
        resources={
            r"/api/*": {
                "origins": "*"
            }
        }
    )

    # ========================================================
    # HEALTH CHECK
    # ========================================================

    @app.get("/api/ai/health")
    def health_check():
        return jsonify({
            "status": "UP",
            "service": settings.APP_NAME,
            "environment": settings.APP_ENV,
            "port": settings.APP_PORT
        }), 200

    # ========================================================
    # ROOT ENDPOINT
    # ========================================================

    @app.get("/")
    def root():
        return jsonify({
            "service": settings.APP_NAME,
            "status": "running",
            "message": "MathMentor AI Module is running."
        }), 200

    # ========================================================
    # REGISTER BLUEPRINTS
    # ========================================================

    from routes.weakness_routes import weakness_bp
    from routes.quiz_routes import quiz_bp
    from routes.mixed_quiz_routes import mixed_quiz_bp
    from routes.recommendation_routes import recommendation_bp
    from routes.tutor_routes import tutor_bp

    # IMPORTANT:
    # Lessons API
    from routes.lesson_routes import lesson_bp

    # --------------------------------------------------------
    # Weakness
    # --------------------------------------------------------

    app.register_blueprint(
        weakness_bp,
        url_prefix="/api/ai/weakness"
    )

    # --------------------------------------------------------
    # Quiz
    # --------------------------------------------------------

    app.register_blueprint(
        quiz_bp,
        url_prefix="/api/ai/quiz"
    )

    # --------------------------------------------------------
    # Mixed Quiz
    # --------------------------------------------------------

    app.register_blueprint(
        mixed_quiz_bp,
        url_prefix="/api/ai/mixed-quiz"
    )

    # --------------------------------------------------------
    # Recommendations
    # --------------------------------------------------------

    app.register_blueprint(
        recommendation_bp,
        url_prefix="/api/ai/recommendations"
    )

    # --------------------------------------------------------
    # AI Tutor
    # --------------------------------------------------------

    app.register_blueprint(
        tutor_bp,
        url_prefix="/api/ai/tutor"
    )

    # --------------------------------------------------------
    # Lessons
    # --------------------------------------------------------

    app.register_blueprint(
        lesson_bp,
        url_prefix="/api/ai/lessons"
    )

    # ========================================================
    # 404 HANDLER
    # ========================================================

    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            "success": False,
            "error": "Endpoint not found."
        }), 404

    # ========================================================
    # 400 HANDLER
    # ========================================================

    @app.errorhandler(400)
    def bad_request(error):
        return jsonify({
            "success": False,
            "error": "Bad request."
        }), 400

    # ========================================================
    # 500 HANDLER
    # ========================================================

    @app.errorhandler(500)
    def internal_server_error(error):
        return jsonify({
            "success": False,
            "error": "Internal AI module server error."
        }), 500

    return app


# ============================================================
# CREATE APPLICATION
# ============================================================

app = create_app()


# ============================================================
# APPLICATION ENTRY POINT
# ============================================================

if __name__ == "__main__":
    app.run(
        host=settings.APP_HOST,
        port=settings.APP_PORT,
        debug=(
            settings.APP_ENV == "development"
        )
    )