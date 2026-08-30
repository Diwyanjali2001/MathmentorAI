package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.weaktopic.WeakTopicRequest;
import com.mathmentor.aibackend.dto.weaktopic.WeakTopicResponse;
import com.mathmentor.aibackend.entity.Question;
import com.mathmentor.aibackend.entity.QuizAnswer;
import com.mathmentor.aibackend.entity.QuizAttempt;
import com.mathmentor.aibackend.entity.Subtopic;
import com.mathmentor.aibackend.entity.Topic;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.entity.WeakTopic;
import com.mathmentor.aibackend.repository.SubTopicRepository;
import com.mathmentor.aibackend.repository.TopicRepository;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.repository.WeakTopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WeakTopicService {

    private final WeakTopicRepository weakTopicRepository;
    private final UserRepository userRepository;
    private final TopicRepository topicRepository;
    private final SubTopicRepository subTopicRepository;


    // =========================================================
    // CREATE WEAK TOPIC MANUALLY
    // =========================================================

    public WeakTopicResponse createWeakTopic(
            WeakTopicRequest request
    ) {

        if (request == null) {
            throw new RuntimeException(
                    "Weak topic request is required"
            );
        }

        User user = userRepository
                .findById(request.getUserId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with id: "
                                        + request.getUserId()
                        )
                );

        Topic topic = topicRepository
                .findById(request.getTopicId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Topic not found with id: "
                                        + request.getTopicId()
                        )
                );

        Subtopic subtopic = null;

        if (request.getSubtopicId() != null) {

            subtopic = subTopicRepository
                    .findById(request.getSubtopicId())
                    .orElseThrow(() ->
                            new RuntimeException(
                                    "Subtopic not found with id: "
                                            + request.getSubtopicId()
                            )
                    );

            validateSubtopicBelongsToTopic(
                    subtopic,
                    topic
            );
        }

        validateScore(request.getScore());

        WeakTopic weakTopic =
                new WeakTopic();

        weakTopic.setUser(user);
        weakTopic.setTopic(topic);
        weakTopic.setSubtopic(subtopic);
        weakTopic.setScore(request.getScore());
        weakTopic.setWeaknessLevel(
                normalizeWeaknessLevel(
                        request.getWeaknessLevel()
                )
        );

        WeakTopic saved =
                weakTopicRepository.save(
                        weakTopic
                );

        return mapToResponse(saved);
    }


    // =========================================================
    // AUTOMATIC WEAKNESS DETECTION
    // =========================================================
    //
    // Called after a quiz attempt is completed.
    //
    // It calculates performance per topic/subtopic
    // using the answers in the quiz attempt.
    // =========================================================

    @Transactional
    public void analyzeQuizAttempt(
            QuizAttempt attempt
    ) {

        if (attempt == null) {
            throw new RuntimeException(
                    "Quiz attempt is required"
            );
        }

        if (attempt.getUser() == null) {
            throw new RuntimeException(
                    "Quiz attempt user is required"
            );
        }

        if (attempt.getAnswers() == null ||
                attempt.getAnswers().isEmpty()) {

            return;
        }


        /*
         * Each topic gets:
         *
         * totalMarks
         * obtainedMarks
         *
         * We keep the subtopic as part of the key
         * so that weakness can be identified more precisely.
         */
        Map<String, TopicPerformance> performances =
                new HashMap<>();


        for (QuizAnswer answer :
                attempt.getAnswers()) {

            if (answer == null ||
                    answer.getQuestion() == null) {

                continue;
            }

            Question question =
                    answer.getQuestion();

            if (question.getQuiz() == null ||
                    question.getQuiz()
                            .getSubtopic() == null) {

                continue;
            }

            Subtopic subtopic =
                    question.getQuiz()
                            .getSubtopic();

            Topic topic =
                    subtopic.getTopic();

            if (topic == null) {
                continue;
            }


            Integer marks =
                    question.getMarks();

            int questionMarks =
                    marks == null ? 0 : marks;


            /*
             * Important:
             *
             * Correct answer gets the full question marks.
             * Wrong answer gets zero.
             */
            int obtainedMarks =
                    answer.isCorrect()
                            ? questionMarks
                            : 0;


            String key =
                    topic.getId()
                            + ":"
                            + subtopic.getId();


            TopicPerformance performance =
                    performances.computeIfAbsent(
                            key,
                            ignored ->
                                    new TopicPerformance(
                                            topic,
                                            subtopic
                                    )
                    );


            performance.totalMarks +=
                    questionMarks;

            performance.obtainedMarks +=
                    obtainedMarks;
        }


        // -----------------------------------------------------
        // Save/update each topic performance
        // -----------------------------------------------------

        for (TopicPerformance performance :
                performances.values()) {

            double score = 0.0;

            if (performance.totalMarks > 0) {

                score =
                        (
                                (double)
                                        performance.obtainedMarks
                                        /
                                        performance.totalMarks
                        ) * 100.0;
            }

            score =
                    Math.round(
                            score * 100.0
                    ) / 100.0;


            String weaknessLevel =
                    classifyPerformance(
                            score
                    );


            updateWeakTopic(
                    attempt.getUser(),
                    performance.topic,
                    performance.subtopic,
                    score,
                    weaknessLevel
            );
        }
    }


    // =========================================================
    // UPDATE / CREATE AUTOMATIC WEAK TOPIC
    // =========================================================

    private void updateWeakTopic(
            User user,
            Topic topic,
            Subtopic subtopic,
            double score,
            String weaknessLevel
    ) {

        WeakTopic existing =
                findExistingWeakTopic(
                        user,
                        topic,
                        subtopic
                );


        /*
         * Weak and Medium areas need attention.
         *
         * Good and Excellent:
         * remove old weakness record if one exists.
         */
        if (score < 60.0) {

            if (existing == null) {

                existing =
                        new WeakTopic();

                existing.setUser(user);
                existing.setTopic(topic);
                existing.setSubtopic(subtopic);
            }

            existing.setScore(score);

            existing.setWeaknessLevel(
                    weaknessLevel
            );

            weakTopicRepository.save(
                    existing
            );

        } else {

            /*
             * Student has improved in this area.
             * Remove the old weak-topic record.
             */
            if (existing != null) {

                weakTopicRepository.delete(
                        existing
                );
            }
        }
    }


    // =========================================================
    // FIND EXISTING WEAK TOPIC
    // =========================================================

    private WeakTopic findExistingWeakTopic(
            User user,
            Topic topic,
            Subtopic subtopic
    ) {

        return weakTopicRepository
                .findAll()
                .stream()
                .filter(item ->
                        item.getUser() != null
                                &&
                        item.getTopic() != null
                                &&
                        item.getUser()
                                .getId()
                                .equals(
                                        user.getId()
                                )
                                &&
                        item.getTopic()
                                .getId()
                                .equals(
                                        topic.getId()
                                )
                                &&
                        sameSubtopic(
                                item.getSubtopic(),
                                subtopic
                        )
                )
                .findFirst()
                .orElse(null);
    }


    // =========================================================
    // GET WEAK TOPIC BY ID
    // =========================================================

    public WeakTopicResponse getWeakTopicById(
            Long weakTopicId
    ) {

        WeakTopic weakTopic =
                weakTopicRepository
                        .findById(weakTopicId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Weak topic not found with id: "
                                                + weakTopicId
                                )
                        );

        return mapToResponse(
                weakTopic
        );
    }


    // =========================================================
    // GET ALL WEAK TOPICS
    // =========================================================

    public List<WeakTopicResponse> getAllWeakTopics() {

        return weakTopicRepository
                .findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET USER WEAK TOPICS
    // =========================================================

    public List<WeakTopicResponse> getWeakTopicsByUser(
            Long userId
    ) {

        if (!userRepository.existsById(userId)) {

            throw new RuntimeException(
                    "User not found with id: "
                            + userId
            );
        }

        return weakTopicRepository
                .findAll()
                .stream()
                .filter(item ->
                        item.getUser() != null
                                &&
                        item.getUser()
                                .getId()
                                .equals(
                                        userId
                                )
                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET WEAK TOPICS BY TOPIC
    // =========================================================

    public List<WeakTopicResponse> getWeakTopicsByTopic(
            Long topicId
    ) {

        if (!topicRepository.existsById(topicId)) {

            throw new RuntimeException(
                    "Topic not found with id: "
                            + topicId
            );
        }

        return weakTopicRepository
                .findAll()
                .stream()
                .filter(item ->
                        item.getTopic() != null
                                &&
                        item.getTopic()
                                .getId()
                                .equals(
                                        topicId
                                )
                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET WEAK TOPICS BY SUBTOPIC
    // =========================================================

    public List<WeakTopicResponse>
    getWeakTopicsBySubtopic(
            Long subtopicId
    ) {

        if (!subTopicRepository
                .existsById(subtopicId)) {

            throw new RuntimeException(
                    "Subtopic not found with id: "
                            + subtopicId
            );
        }

        return weakTopicRepository
                .findAll()
                .stream()
                .filter(item ->
                        item.getSubtopic() != null
                                &&
                        item.getSubtopic()
                                .getId()
                                .equals(
                                        subtopicId
                                )
                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // UPDATE WEAK TOPIC MANUALLY
    // =========================================================

    public WeakTopicResponse updateWeakTopic(
            Long weakTopicId,
            WeakTopicRequest request
    ) {

        if (request == null) {
            throw new RuntimeException(
                    "Weak topic request is required"
            );
        }

        WeakTopic weakTopic =
                weakTopicRepository
                        .findById(weakTopicId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Weak topic not found with id: "
                                                + weakTopicId
                                )
                        );


        User user =
                userRepository
                        .findById(
                                request.getUserId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found with id: "
                                                + request.getUserId()
                                )
                        );


        Topic topic =
                topicRepository
                        .findById(
                                request.getTopicId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Topic not found with id: "
                                                + request.getTopicId()
                                )
                        );


        Subtopic subtopic = null;

        if (request.getSubtopicId() != null) {

            subtopic =
                    subTopicRepository
                            .findById(
                                    request.getSubtopicId()
                            )
                            .orElseThrow(() ->
                                    new RuntimeException(
                                            "Subtopic not found with id: "
                                                    + request.getSubtopicId()
                                    )
                            );

            validateSubtopicBelongsToTopic(
                    subtopic,
                    topic
            );
        }


        validateScore(
                request.getScore()
        );


        weakTopic.setUser(user);
        weakTopic.setTopic(topic);
        weakTopic.setSubtopic(subtopic);

        weakTopic.setScore(
                request.getScore()
        );

        weakTopic.setWeaknessLevel(
                normalizeWeaknessLevel(
                        request.getWeaknessLevel()
                )
        );


        WeakTopic updated =
                weakTopicRepository.save(
                        weakTopic
                );

        return mapToResponse(
                updated
        );
    }


    // =========================================================
    // DELETE WEAK TOPIC
    // =========================================================

    public void deleteWeakTopic(
            Long weakTopicId
    ) {

        WeakTopic weakTopic =
                weakTopicRepository
                        .findById(weakTopicId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Weak topic not found with id: "
                                                + weakTopicId
                                )
                        );

        weakTopicRepository.delete(
                weakTopic
        );
    }


    // =========================================================
    // DELETE USER WEAK TOPICS
    // =========================================================

    public void deleteWeakTopicsByUser(
            Long userId
    ) {

        if (!userRepository.existsById(userId)) {

            throw new RuntimeException(
                    "User not found with id: "
                            + userId
            );
        }


        List<WeakTopic> weakTopics =
                weakTopicRepository
                        .findAll()
                        .stream()
                        .filter(item ->
                                item.getUser() != null
                                        &&
                                item.getUser()
                                        .getId()
                                        .equals(
                                                userId
                                        )
                        )
                        .toList();


        weakTopicRepository.deleteAll(
                weakTopics
        );
    }


    // =========================================================
    // CHECK EXISTS
    // =========================================================

    public boolean weakTopicExists(
            Long weakTopicId
    ) {

        return weakTopicRepository
                .existsById(
                        weakTopicId
                );
    }


    // =========================================================
    // PERFORMANCE CLASSIFICATION
    // =========================================================

    private String classifyPerformance(
            double score
    ) {

        if (score < 50.0) {
            return "WEAK";
        }

        if (score < 60.0) {
            return "MEDIUM";
        }

        if (score < 70.0) {
            return "GOOD";
        }

        return "EXCELLENT";
    }


    // =========================================================
    // VALIDATE SCORE
    // =========================================================

    private void validateScore(
            Double score
    ) {

        if (score == null) {
            return;
        }

        if (score < 0.0 ||
                score > 100.0) {

            throw new RuntimeException(
                    "Score must be between 0 and 100"
            );
        }
    }


    // =========================================================
    // NORMALIZE WEAKNESS LEVEL
    // =========================================================

    private String normalizeWeaknessLevel(
            String level
    ) {

        if (level == null ||
                level.isBlank()) {

            return null;
        }

        return level
                .trim()
                .toUpperCase();
    }


    // =========================================================
    // SUBTOPIC VALIDATION
    // =========================================================

    private void validateSubtopicBelongsToTopic(
            Subtopic subtopic,
            Topic topic
    ) {

        if (subtopic.getTopic() == null ||
                !subtopic.getTopic()
                        .getId()
                        .equals(
                                topic.getId()
                        )) {

            throw new RuntimeException(
                    "Subtopic does not belong to the selected topic"
            );
        }
    }


    // =========================================================
    // SAME SUBTOPIC
    // =========================================================

    private boolean sameSubtopic(
            Subtopic first,
            Subtopic second
    ) {

        if (first == null &&
                second == null) {

            return true;
        }

        if (first == null ||
                second == null) {

            return false;
        }

        return first.getId()
                .equals(
                        second.getId()
                );
    }


    // =========================================================
    // ENTITY -> RESPONSE
    // =========================================================

    private WeakTopicResponse mapToResponse(
            WeakTopic weakTopic
    ) {

        Long userId =
                weakTopic.getUser() != null
                        ? weakTopic.getUser()
                                .getId()
                        : null;

        Long topicId =
                weakTopic.getTopic() != null
                        ? weakTopic.getTopic()
                                .getId()
                        : null;

        String topicName =
                weakTopic.getTopic() != null
                        ? weakTopic.getTopic()
                                .getName()
                        : null;

        Long subtopicId =
                weakTopic.getSubtopic() != null
                        ? weakTopic.getSubtopic()
                                .getId()
                        : null;

        String subtopicName =
                weakTopic.getSubtopic() != null
                        ? weakTopic.getSubtopic()
                                .getName()
                        : null;

        return new WeakTopicResponse(
                weakTopic.getId(),
                userId,
                topicId,
                topicName,
                subtopicId,
                subtopicName,
                weakTopic.getScore(),
                weakTopic.getWeaknessLevel()
        );
    }


    // =========================================================
    // INTERNAL TOPIC PERFORMANCE HOLDER
    // =========================================================

    private static class TopicPerformance {

        private final Topic topic;

        private final Subtopic subtopic;

        private int totalMarks;

        private int obtainedMarks;


        private TopicPerformance(
                Topic topic,
                Subtopic subtopic
        ) {

            this.topic = topic;
            this.subtopic = subtopic;

            this.totalMarks = 0;
            this.obtainedMarks = 0;
        }
    }
}