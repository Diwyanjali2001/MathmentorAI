import importlib


class TestRecommendation:

    def test_module_imports(self):
        module = importlib.import_module(
            "algorithms.recommendation_algorithm"
        )

        assert module is not None

    def test_recommendation_callable_exists(self):
        module = importlib.import_module(
            "algorithms.recommendation_algorithm"
        )

        assert hasattr(
            module,
            "generate_recommendations"
        )

        assert callable(
            module.generate_recommendations
        )

    def test_recommendation_route_imports(self):
        module = importlib.import_module(
            "routes.recommendation_routes"
        )

        assert module is not None

    def test_recommendation_uses_student_result_context(
        self,
        sample_student
    ):
        module = importlib.import_module(
            "algorithms.recommendation_algorithm"
        )

        weak_topics = [
            {
                "topicId": "algebra",
                "topicName": "Algebra",
                "averageScore": 45
            },
            {
                "topicId": "geometry",
                "topicName": "Geometry",
                "averageScore": 55
            }
        ]

        result = module.generate_recommendations(
            weak_topics=weak_topics,
            student_grade=sample_student["grade"]
        )

        assert result is not None
        assert isinstance(result, list)

        assert len(result) == 2

        for recommendation in result:
            assert "topicId" in recommendation
            assert "topicName" in recommendation
            assert "averageScore" in recommendation
            assert "type" in recommendation
            assert "recommendedGrade" in recommendation
            assert "reason" in recommendation

            assert (
                recommendation["recommendedGrade"]
                == sample_student["grade"]
            )

    def test_high_score_topic_is_not_recommended(self):
        module = importlib.import_module(
            "algorithms.recommendation_algorithm"
        )

        weak_topics = [
            {
                "topicId": "algebra",
                "topicName": "Algebra",
                "averageScore": 75
            }
        ]

        result = module.generate_recommendations(
            weak_topics=weak_topics,
            student_grade=9
        )

        assert result == []

    def test_lowest_score_is_highest_priority(self):
        module = importlib.import_module(
            "algorithms.recommendation_algorithm"
        )

        weak_topics = [
            {
                "topicId": "geometry",
                "topicName": "Geometry",
                "averageScore": 55
            },
            {
                "topicId": "algebra",
                "topicName": "Algebra",
                "averageScore": 35
            },
            {
                "topicId": "fractions",
                "topicName": "Fractions",
                "averageScore": 48
            }
        ]

        result = module.generate_recommendations(
            weak_topics=weak_topics,
            student_grade=9
        )

        assert len(result) == 3

        scores = [
            recommendation["averageScore"]
            for recommendation in result
        ]

        assert scores == sorted(scores)

        assert (
            result[0]["topicId"]
            == "algebra"
        )