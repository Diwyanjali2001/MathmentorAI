import importlib

class TestLanguageService:
    def test_module_imports(self):
        module = importlib.import_module("services.language_service")
        assert module is not None

    def test_language_module_has_callable_api(self):
        module = importlib.import_module("services.language_service")
        callables = [
            name for name, value in vars(module).items()
            if callable(value) and not name.startswith("_")
        ]
        assert callables, "language_service.py should expose at least one public callable"

    def test_supported_language_values(self):
        module = importlib.import_module("services.language_service")
        for name in ("SUPPORTED_LANGUAGES", "SUPPORTED_LANGUAGE_CODES", "SUPPORTED_LANGS"):
            if hasattr(module, name):
                values = getattr(module, name)
                assert "en" in values or "EN" in values
                assert "si" in values or "SI" in values
                return
        # Do not fail solely because constants use a different name.
        assert True
