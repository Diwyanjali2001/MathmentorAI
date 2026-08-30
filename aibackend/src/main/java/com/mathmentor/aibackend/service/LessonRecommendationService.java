package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.recommendation.RecommendedLessonResponse;
import com.mathmentor.aibackend.entity.Lesson;
import com.mathmentor.aibackend.entity.Subtopic;
import com.mathmentor.aibackend.entity.Topic;
import com.mathmentor.aibackend.entity.WeakTopic;
import com.mathmentor.aibackend.repository.LessonRepository;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.repository.WeakTopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LessonRecommendationService {

    private final LessonRepository lessonRepository;
    private final WeakTopicRepository weakTopicRepository;
    private final UserRepository userRepository;


    // =========================================================
    // GET RECOMMENDED LESSONS FOR A USER
    // =========================================================

    public List<RecommendedLessonResponse> getRecommendedLessons(
            Long userId
    ) {

        // Check user exists
        if (!userRepository.existsById(userId)) {
            throw new RuntimeException(
                    "User not found with id: " + userId
            );
        }

        /*
         * Get all weak topics and select only the
         * weak topics belonging to this user.
         */
        List<WeakTopic> weakTopics =
                weakTopicRepository.findAll()
                        .stream()
                        .filter(weakTopic ->
                                weakTopic.getUser()
                                        .getId()
                                        .equals(userId)
                        )
                        .toList();

        List<RecommendedLessonResponse> result =
                new ArrayList<>();


        // Process every weak topic
        for (WeakTopic weakTopic : weakTopics) {

            Topic topic = weakTopic.getTopic();

            Subtopic subtopic =
                    weakTopic.getSubtopic();


            // -------------------------------------------------
            // CASE 1: Specific subtopic is weak
            // -------------------------------------------------

            if (subtopic != null) {

                List<Lesson> lessons =
                        subtopic.getLessons();

                if (lessons != null) {

                    for (Lesson lesson : lessons) {

                        result.add(
                                buildRecommendation(
                                        lesson,
                                        topic,
                                        subtopic,
                                        weakTopic
                                )
                        );
                    }
                }

            }

            // -------------------------------------------------
            // CASE 2: Whole topic is weak
            // -------------------------------------------------

            else if (topic != null) {

                List<Subtopic> subtopics =
                        topic.getSubTopics();

                if (subtopics != null) {

                    for (Subtopic currentSubtopic :
                            subtopics) {

                        List<Lesson> lessons =
                                currentSubtopic.getLessons();

                        if (lessons != null) {

                            for (Lesson lesson : lessons) {

                                result.add(
                                        buildRecommendation(
                                                lesson,
                                                topic,
                                                currentSubtopic,
                                                weakTopic
                                        )
                                );
                            }
                        }
                    }
                }
            }
        }

        return result;
    }


    // =========================================================
    // GET LESSONS FOR ONE WEAK TOPIC
    // =========================================================

    public List<RecommendedLessonResponse>
    getRecommendedLessonsByWeakTopic(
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

        List<RecommendedLessonResponse> result =
                new ArrayList<>();

        Topic topic = weakTopic.getTopic();

        Subtopic subtopic =
                weakTopic.getSubtopic();


        // Specific weak subtopic
        if (subtopic != null) {

            List<Lesson> lessons =
                    subtopic.getLessons();

            if (lessons != null) {

                for (Lesson lesson : lessons) {

                    result.add(
                            buildRecommendation(
                                    lesson,
                                    topic,
                                    subtopic,
                                    weakTopic
                            )
                    );
                }
            }

        }

        // Whole weak topic
        else if (topic != null) {

            List<Subtopic> subtopics =
                    topic.getSubTopics();

            if (subtopics != null) {

                for (Subtopic currentSubtopic :
                        subtopics) {

                    List<Lesson> lessons =
                            currentSubtopic.getLessons();

                    if (lessons != null) {

                        for (Lesson lesson : lessons) {

                            result.add(
                                    buildRecommendation(
                                            lesson,
                                            topic,
                                            currentSubtopic,
                                            weakTopic
                                    )
                            );
                        }
                    }
                }
            }
        }

        return result;
    }


    // =========================================================
    // GET LESSONS FOR A TOPIC
    // =========================================================

    public List<RecommendedLessonResponse>
    getLessonsForTopic(Long topicId) {

        List<Lesson> lessons =
                lessonRepository.findAll();

        List<RecommendedLessonResponse> result =
                new ArrayList<>();

        for (Lesson lesson : lessons) {

            if (lesson.getSubtopic() == null) {
                continue;
            }

            Topic topic =
                    lesson.getSubtopic().getTopic();

            if (topic == null) {
                continue;
            }

            if (topic.getId().equals(topicId)) {

                result.add(
                        new RecommendedLessonResponse(
                                lesson.getId(),
                                lesson.getTitle(),
                                lesson.getDescription(),
                                topic.getId(),
                                lesson.getSubtopic().getId(),
                                "Recommended from this topic"
                        )
                );
            }
        }

        return result;
    }


    // =========================================================
    // BUILD RECOMMENDATION
    // =========================================================

    private RecommendedLessonResponse buildRecommendation(
            Lesson lesson,
            Topic topic,
            Subtopic subtopic,
            WeakTopic weakTopic
    ) {

        String reason =
                buildReason(weakTopic);

        return new RecommendedLessonResponse(
                lesson.getId(),
                lesson.getTitle(),
                lesson.getDescription(),
                topic != null
                        ? topic.getId()
                        : null,
                subtopic != null
                        ? subtopic.getId()
                        : null,
                reason
        );
    }


    // =========================================================
    // BUILD REASON
    // =========================================================

    private String buildReason(
            WeakTopic weakTopic
    ) {

        String weaknessLevel =
                weakTopic.getWeaknessLevel();

        Double score =
                weakTopic.getScore();

        if (weaknessLevel == null) {

            return "Recommended based on your performance.";
        }

        if (score == null) {

            return "Recommended because this is one of your weak areas.";
        }

        return "Recommended because your performance in this area "
                + "is " + weaknessLevel
                + " (" + score + "%).";
    }
}