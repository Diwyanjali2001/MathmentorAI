package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.lesson.LessonRequest;
import com.mathmentor.aibackend.dto.lesson.LessonResponse;
import com.mathmentor.aibackend.dto.lesson.LessonSearchRequest;
import com.mathmentor.aibackend.entity.Lesson;
import com.mathmentor.aibackend.entity.Subtopic;
import com.mathmentor.aibackend.repository.LessonRepository;
import com.mathmentor.aibackend.repository.SubTopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LessonService {

    private final LessonRepository lessonRepository;
    private final SubTopicRepository subTopicRepository;


    // =========================================================
    // CREATE LESSON
    // =========================================================

    public LessonResponse createLesson(
            LessonRequest request
    ) {

        if (request == null) {
            throw new RuntimeException(
                    "Lesson request is required"
            );
        }

        if (request.getTitle() == null ||
                request.getTitle().isBlank()) {

            throw new RuntimeException(
                    "Lesson title is required"
            );
        }

        if (request.getSubtopicId() == null) {

            throw new RuntimeException(
                    "Subtopic is required"
            );
        }

        Subtopic subtopic = subTopicRepository
                .findById(request.getSubtopicId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subtopic not found with id: "
                                        + request.getSubtopicId()
                        )
                );

        Lesson lesson = new Lesson();

        lesson.setTitle(
                request.getTitle().trim()
        );

        lesson.setDescription(
                request.getDescription()
        );

        lesson.setSubtopic(subtopic);

        Lesson savedLesson =
                lessonRepository.save(lesson);

        return mapToResponse(savedLesson);
    }


    // =========================================================
    // GET LESSON BY ID
    // =========================================================

    public LessonResponse getLessonById(
            Long lessonId
    ) {

        Lesson lesson = lessonRepository
                .findById(lessonId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Lesson not found with id: "
                                        + lessonId
                        )
                );

        return mapToResponse(lesson);
    }


    // =========================================================
    // GET ALL LESSONS
    // =========================================================

    public List<LessonResponse> getAllLessons() {

        return lessonRepository
                .findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET LESSONS BY SUBTOPIC
    // =========================================================

    public List<LessonResponse> getLessonsBySubtopic(
            Long subtopicId
    ) {

        if (!subTopicRepository.existsById(subtopicId)) {

            throw new RuntimeException(
                    "Subtopic not found with id: "
                            + subtopicId
            );
        }

        /*
         * Better to query lessons directly from
         * LessonRepository instead of relying on
         * subtopic.getLessons().
         */
        return lessonRepository
                .findBySubtopicId(subtopicId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // SEARCH LESSONS
    // =========================================================

    public List<LessonResponse> searchLessons(
            LessonSearchRequest request
    ) {

        List<Lesson> lessons =
                lessonRepository.findAll();

        if (request == null) {
            return lessons
                    .stream()
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }

        return lessons
                .stream()

                // -------------------------------------------------
                // Keyword filter
                // -------------------------------------------------
                .filter(lesson -> {

                    if (request.getKeyword() == null ||
                            request.getKeyword().isBlank()) {

                        return true;
                    }

                    String keyword =
                            request.getKeyword()
                                    .trim()
                                    .toLowerCase();

                    boolean titleMatch =
                            lesson.getTitle() != null
                            && lesson.getTitle()
                                    .toLowerCase()
                                    .contains(keyword);

                    boolean descriptionMatch =
                            lesson.getDescription() != null
                            && lesson.getDescription()
                                    .toLowerCase()
                                    .contains(keyword);

                    return titleMatch || descriptionMatch;
                })

                // -------------------------------------------------
                // Grade filter
                // -------------------------------------------------
                .filter(lesson -> {

                    if (request.getGradeId() == null) {
                        return true;
                    }

                    return lesson.getSubtopic() != null
                            && lesson.getSubtopic().getTopic() != null
                            && lesson.getSubtopic()
                                    .getTopic()
                                    .getSubject() != null
                            && lesson.getSubtopic()
                                    .getTopic()
                                    .getSubject()
                                    .getGrade() != null
                            && lesson.getSubtopic()
                                    .getTopic()
                                    .getSubject()
                                    .getGrade()
                                    .getId()
                                    .equals(
                                            request.getGradeId()
                                    );
                })

                // -------------------------------------------------
                // Subject filter
                // -------------------------------------------------
                .filter(lesson -> {

                    if (request.getSubjectId() == null) {
                        return true;
                    }

                    return lesson.getSubtopic() != null
                            && lesson.getSubtopic().getTopic() != null
                            && lesson.getSubtopic()
                                    .getTopic()
                                    .getSubject() != null
                            && lesson.getSubtopic()
                                    .getTopic()
                                    .getSubject()
                                    .getId()
                                    .equals(
                                            request.getSubjectId()
                                    );
                })

                // -------------------------------------------------
                // Topic filter
                // -------------------------------------------------
                .filter(lesson -> {

                    if (request.getTopicId() == null) {
                        return true;
                    }

                    return lesson.getSubtopic() != null
                            && lesson.getSubtopic().getTopic() != null
                            && lesson.getSubtopic()
                                    .getTopic()
                                    .getId()
                                    .equals(
                                            request.getTopicId()
                                    );
                })

                // -------------------------------------------------
                // Subtopic filter
                // -------------------------------------------------
                .filter(lesson -> {

                    if (request.getSubtopicId() == null) {
                        return true;
                    }

                    return lesson.getSubtopic() != null
                            && lesson.getSubtopic()
                                    .getId()
                                    .equals(
                                            request.getSubtopicId()
                                    );
                })

                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // UPDATE LESSON
    // =========================================================

    public LessonResponse updateLesson(
            Long lessonId,
            LessonRequest request
    ) {

        if (request == null) {
            throw new RuntimeException(
                    "Lesson request is required"
            );
        }

        Lesson lesson = lessonRepository
                .findById(lessonId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Lesson not found with id: "
                                        + lessonId
                        )
                );

        if (request.getTitle() == null ||
                request.getTitle().isBlank()) {

            throw new RuntimeException(
                    "Lesson title is required"
            );
        }

        Subtopic subtopic = subTopicRepository
                .findById(request.getSubtopicId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subtopic not found with id: "
                                        + request.getSubtopicId()
                        )
                );

        lesson.setTitle(
                request.getTitle().trim()
        );

        lesson.setDescription(
                request.getDescription()
        );

        lesson.setSubtopic(subtopic);

        Lesson updatedLesson =
                lessonRepository.save(lesson);

        return mapToResponse(updatedLesson);
    }


    // =========================================================
    // DELETE LESSON
    // =========================================================

    public void deleteLesson(
            Long lessonId
    ) {

        Lesson lesson = lessonRepository
                .findById(lessonId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Lesson not found with id: "
                                        + lessonId
                        )
                );

        lessonRepository.delete(lesson);
    }


    // =========================================================
    // CHECK LESSON EXISTS
    // =========================================================

    public boolean lessonExists(
            Long lessonId
    ) {

        return lessonRepository
                .existsById(lessonId);
    }


    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private LessonResponse mapToResponse(
            Lesson lesson
    ) {

        Long subtopicId = null;
        String subtopicName = null;

        if (lesson.getSubtopic() != null) {

            subtopicId =
                    lesson.getSubtopic().getId();

            subtopicName =
                    lesson.getSubtopic().getName();
        }

        return new LessonResponse(
                lesson.getId(),
                lesson.getTitle(),
                lesson.getDescription(),
                subtopicId,
                subtopicName
        );
    }
}