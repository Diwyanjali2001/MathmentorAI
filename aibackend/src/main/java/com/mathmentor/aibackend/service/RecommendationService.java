package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.recommendation.RecommendationResponse;
import com.mathmentor.aibackend.entity.Recommendation;
import com.mathmentor.aibackend.entity.Subtopic;
import com.mathmentor.aibackend.entity.Topic;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.entity.WeakTopic;
import com.mathmentor.aibackend.enums.RecommendationType;
import com.mathmentor.aibackend.repository.RecommendationRepository;
import com.mathmentor.aibackend.repository.SubTopicRepository;
import com.mathmentor.aibackend.repository.TopicRepository;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.repository.WeakTopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final RecommendationRepository recommendationRepository;
    private final UserRepository userRepository;
    private final TopicRepository topicRepository;
    private final SubTopicRepository subTopicRepository;
    private final WeakTopicRepository weakTopicRepository;


    // =========================================================
    // CREATE RECOMMENDATION
    // =========================================================

    public RecommendationResponse createRecommendation(
            Long userId,
            Long topicId,
            Long subtopicId,
            String recommendationText,
            RecommendationType type
    ) {

        User user = userRepository
                .findById(userId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with id: " + userId
                        )
                );

        Topic topic = topicRepository
                .findById(topicId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Topic not found with id: " + topicId
                        )
                );

        Subtopic subtopic = null;

        if (subtopicId != null) {

            subtopic = subTopicRepository
                    .findById(subtopicId)
                    .orElseThrow(() ->
                            new RuntimeException(
                                    "Subtopic not found with id: "
                                            + subtopicId
                            )
                    );

            if (subtopic.getTopic() == null ||
                    !subtopic.getTopic()
                            .getId()
                            .equals(topic.getId())) {

                throw new RuntimeException(
                        "Subtopic does not belong to the selected topic"
                );
            }
        }

        if (recommendationText == null ||
                recommendationText.isBlank()) {

            throw new RuntimeException(
                    "Recommendation text is required"
            );
        }

        if (type == null) {

            throw new RuntimeException(
                    "Recommendation type is required"
            );
        }


        Recommendation recommendation =
                new Recommendation();

        recommendation.setUser(user);
        recommendation.setTopic(topic);
        recommendation.setSubtopic(subtopic);
        recommendation.setRecommendationText(
                recommendationText
        );
        recommendation.setType(type);
        recommendation.setCompleted(false);


        Recommendation savedRecommendation =
                recommendationRepository.save(
                        recommendation
                );

        return mapToResponse(savedRecommendation);
    }


    // =========================================================
    // GENERATE RECOMMENDATIONS FROM WEAK TOPICS
    // =========================================================

    @Transactional
    public List<RecommendationResponse>
    generateRecommendationsForUser(
            Long userId
    ) {

        if (!userRepository.existsById(userId)) {

            throw new RuntimeException(
                    "User not found with id: " + userId
            );
        }

        List<WeakTopic> weakTopics =
                weakTopicRepository
                        .findAll()
                        .stream()
                        .filter(weakTopic ->
                                weakTopic.getUser() != null
                                && weakTopic.getUser()
                                        .getId()
                                        .equals(userId)
                        )
                        .toList();


        List<Recommendation> recommendations =
                new java.util.ArrayList<>();


        for (WeakTopic weakTopic : weakTopics) {

            if (weakTopic.getTopic() == null) {
                continue;
            }


            // -------------------------------------------------
            // Build recommendation text
            // -------------------------------------------------

            String text =
                    buildWeakTopicRecommendation(
                            weakTopic
                    );


            // -------------------------------------------------
            // Check whether same recommendation already exists
            // -------------------------------------------------

            boolean alreadyExists =
                    recommendationRepository
                            .findAll()
                            .stream()
                            .anyMatch(existing ->
                                    existing.getUser() != null
                                    && existing.getTopic() != null
                                    && existing.getUser()
                                            .getId()
                                            .equals(userId)
                                    && existing.getTopic()
                                            .getId()
                                            .equals(
                                                    weakTopic
                                                            .getTopic()
                                                            .getId()
                                            )
                                    && sameSubtopic(
                                            existing.getSubtopic(),
                                            weakTopic.getSubtopic()
                                    )
                                    && existing.getType()
                                            == RecommendationType.WEAK_TOPIC
                                    && !existing.isCompleted()
                            );


            if (alreadyExists) {
                continue;
            }


            // -------------------------------------------------
            // Create recommendation
            // -------------------------------------------------

            Recommendation recommendation =
                    new Recommendation();

            recommendation.setUser(
                    weakTopic.getUser()
            );

            recommendation.setTopic(
                    weakTopic.getTopic()
            );

            recommendation.setSubtopic(
                    weakTopic.getSubtopic()
            );

            recommendation.setRecommendationText(
                    text
            );

            recommendation.setType(
                    RecommendationType.WEAK_TOPIC
            );

            recommendation.setCompleted(false);


            recommendations.add(
                    recommendation
            );
        }


        if (!recommendations.isEmpty()) {

            recommendationRepository.saveAll(
                    recommendations
            );
        }


        return recommendations
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET RECOMMENDATIONS BY USER
    // =========================================================

    public List<RecommendationResponse>
    getRecommendationsByUser(
            Long userId
    ) {

        if (!userRepository.existsById(userId)) {

            throw new RuntimeException(
                    "User not found with id: " + userId
            );
        }

        return recommendationRepository
                .findAll()
                .stream()
                .filter(recommendation ->
                        recommendation.getUser() != null
                        && recommendation.getUser()
                                .getId()
                                .equals(userId)
                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET ACTIVE RECOMMENDATIONS
    // =========================================================

    public List<RecommendationResponse>
    getActiveRecommendations(
            Long userId
    ) {

        return getRecommendationsByUser(userId)
                .stream()
                .filter(recommendation ->
                        !recommendation.isCompleted()
                )
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET RECOMMENDATION BY ID
    // =========================================================

    public RecommendationResponse
    getRecommendationById(
            Long recommendationId
    ) {

        Recommendation recommendation =
                recommendationRepository
                        .findById(recommendationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Recommendation not found with id: "
                                                + recommendationId
                                )
                        );

        return mapToResponse(recommendation);
    }


    // =========================================================
    // MARK AS COMPLETED
    // =========================================================

    public RecommendationResponse completeRecommendation(
            Long recommendationId
    ) {

        Recommendation recommendation =
                recommendationRepository
                        .findById(recommendationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Recommendation not found with id: "
                                                + recommendationId
                                )
                        );

        recommendation.setCompleted(true);

        Recommendation updatedRecommendation =
                recommendationRepository.save(
                        recommendation
                );

        return mapToResponse(
                updatedRecommendation
        );
    }


    // =========================================================
    // MARK AS INCOMPLETE
    // =========================================================

    public RecommendationResponse reopenRecommendation(
            Long recommendationId
    ) {

        Recommendation recommendation =
                recommendationRepository
                        .findById(recommendationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Recommendation not found with id: "
                                                + recommendationId
                                )
                        );

        recommendation.setCompleted(false);

        Recommendation updatedRecommendation =
                recommendationRepository.save(
                        recommendation
                );

        return mapToResponse(
                updatedRecommendation
        );
    }


    // =========================================================
    // DELETE RECOMMENDATION
    // =========================================================

    public void deleteRecommendation(
            Long recommendationId
    ) {

        Recommendation recommendation =
                recommendationRepository
                        .findById(recommendationId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Recommendation not found with id: "
                                                + recommendationId
                                )
                        );

        recommendationRepository.delete(
                recommendation
        );
    }


    // =========================================================
    // DELETE USER RECOMMENDATIONS
    // =========================================================

    public void deleteUserRecommendations(
            Long userId
    ) {

        if (!userRepository.existsById(userId)) {

            throw new RuntimeException(
                    "User not found with id: " + userId
            );
        }

        List<Recommendation> recommendations =
                recommendationRepository
                        .findAll()
                        .stream()
                        .filter(recommendation ->
                                recommendation.getUser() != null
                                && recommendation.getUser()
                                        .getId()
                                        .equals(userId)
                        )
                        .toList();

        recommendationRepository.deleteAll(
                recommendations
        );
    }


    // =========================================================
    // BUILD WEAK TOPIC RECOMMENDATION
    // =========================================================

    private String buildWeakTopicRecommendation(
            WeakTopic weakTopic
    ) {

        String topicName =
                weakTopic.getTopic().getName();

        String subtopicName =
                weakTopic.getSubtopic() != null
                        ? weakTopic.getSubtopic().getName()
                        : null;

        Double score =
                weakTopic.getScore();

        String weaknessLevel =
                weakTopic.getWeaknessLevel();


        if (subtopicName != null) {

            if (score != null &&
                    weaknessLevel != null) {

                return "You need more practice in "
                        + topicName
                        + " - "
                        + subtopicName
                        + ". Your current performance is "
                        + score
                        + "% ("
                        + weaknessLevel
                        + "). Review the related lesson "
                        + "and attempt the practice quiz.";
            }

            return "You need more practice in "
                    + topicName
                    + " - "
                    + subtopicName
                    + ". Review the related lesson "
                    + "and attempt the practice quiz.";
        }


        if (score != null &&
                weaknessLevel != null) {

            return "Your performance in "
                    + topicName
                    + " needs improvement. "
                    + "Current score: "
                    + score
                    + "% ("
                    + weaknessLevel
                    + "). Review the topic lessons "
                    + "and complete the related quizzes.";
        }


        return "You need more practice in "
                + topicName
                + ". Review the lessons and "
                + "complete the related quizzes.";
    }


    // =========================================================
    // SAME SUBTOPIC CHECK
    // =========================================================

    private boolean sameSubtopic(
            Subtopic first,
            Subtopic second
    ) {

        if (first == null && second == null) {
            return true;
        }

        if (first == null || second == null) {
            return false;
        }

        return first.getId()
                .equals(second.getId());
    }


    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private RecommendationResponse mapToResponse(
            Recommendation recommendation
    ) {

        Long userId =
                recommendation.getUser() != null
                        ? recommendation.getUser().getId()
                        : null;

        Long topicId =
                recommendation.getTopic() != null
                        ? recommendation.getTopic().getId()
                        : null;

        String topicName =
                recommendation.getTopic() != null
                        ? recommendation.getTopic().getName()
                        : null;

        Long subtopicId =
                recommendation.getSubtopic() != null
                        ? recommendation.getSubtopic().getId()
                        : null;

        String subtopicName =
                recommendation.getSubtopic() != null
                        ? recommendation.getSubtopic().getName()
                        : null;

        return new RecommendationResponse(
                recommendation.getId(),
                userId,
                topicId,
                topicName,
                subtopicId,
                subtopicName,
                recommendation.getRecommendationText(),
                recommendation.getType().name(),
                recommendation.isCompleted()
        );
    }
}