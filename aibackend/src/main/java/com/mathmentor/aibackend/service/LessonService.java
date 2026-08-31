package com.mathmentor.aibackend.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.mathmentor.aibackend.dto.lesson.LessonRequest;
import com.mathmentor.aibackend.dto.lesson.LessonResponse;
import com.mathmentor.aibackend.dto.lesson.LessonSearchRequest;
import com.mathmentor.aibackend.entity.Lesson;
import com.mathmentor.aibackend.entity.LessonContent;
import com.mathmentor.aibackend.entity.Subtopic;
import com.mathmentor.aibackend.enums.ContentType;
import com.mathmentor.aibackend.repository.LessonContentRepository;
import com.mathmentor.aibackend.repository.LessonRepository;
import com.mathmentor.aibackend.repository.SubTopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LessonService {

    // =========================================================
    // REPOSITORIES
    // =========================================================

    private final LessonRepository lessonRepository;

    private final SubTopicRepository subTopicRepository;

    private final LessonContentRepository lessonContentRepository;

    // =========================================================
    // REST TEMPLATE
    // =========================================================

    private final RestTemplate restTemplate;

    // =========================================================
    // OBJECT MAPPER
    // =========================================================

    private final ObjectMapper objectMapper;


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
                // KEYWORD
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
                // GRADE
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
                // SUBJECT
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
                // TOPIC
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
                // SUBTOPIC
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
    // AI LESSONS - GET FROM PYTHON
    // =========================================================

    public Object getAILessons(
            Integer grade,
            String subject,
            String language
    ) {

        String url =
                "http://localhost:5000/api/ai/lessons"
                + "?grade=" + grade
                + "&subject=" + subject
                + "&language=" + language;

        return restTemplate.getForObject(
                url,
                Object.class
        );
    }


    // =========================================================
    // AI SINGLE LESSON - GET FROM PYTHON
    // =========================================================

    public Object getAILessonById(
            String lessonId,
            Integer grade,
            String subject,
            String language
    ) {

        String url =
                "http://localhost:5000/api/ai/lessons/"
                + lessonId
                + "?grade=" + grade
                + "&subject=" + subject
                + "&language=" + language;

        return restTemplate.getForObject(
                url,
                Object.class
        );
    }


    // =========================================================
    // IMPORT AI LESSON INTO DATABASE
    // =========================================================
    //
    // Python AI
    //      ↓
    // get lesson JSON
    //      ↓
    // Create Lesson
    //      ↓
    // Create LessonContent records
    //
    // =========================================================

    @Transactional
    public LessonResponse importAILessonToDatabase(
            String lessonId,
            Integer grade,
            String subject,
            String language,
            Long subtopicId
    ) {

        // -----------------------------------------------------
        // 1. Validate subtopic
        // -----------------------------------------------------

        if (subtopicId == null) {

            throw new RuntimeException(
                    "Subtopic ID is required to save AI lesson."
            );
        }

        Subtopic subtopic =
                subTopicRepository
                        .findById(subtopicId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Subtopic not found with id: "
                                                + subtopicId
                                )
                        );


        // -----------------------------------------------------
        // 2. Get lesson from Python AI module
        // -----------------------------------------------------

        String url =
                "http://localhost:5000/api/ai/lessons/"
                        + lessonId
                        + "?grade=" + grade
                        + "&subject=" + subject
                        + "&language=" + language;

        Object aiResponse =
                restTemplate.getForObject(
                        url,
                        Object.class
                );

        if (aiResponse == null) {

            throw new RuntimeException(
                    "No response received from AI module."
            );
        }


        // -----------------------------------------------------
        // 3. Convert response to Map
        // -----------------------------------------------------

        Map<?, ?> responseMap =
                objectMapper.convertValue(
                        aiResponse,
                        Map.class
                );

        Object lessonObject =
                responseMap.get("lesson");

        if (lessonObject == null) {

            throw new RuntimeException(
                    "AI response does not contain lesson data."
            );
        }

        Map<?, ?> lessonMap =
                objectMapper.convertValue(
                        lessonObject,
                        Map.class
                );


        // -----------------------------------------------------
        // 4. Read lesson information
        // -----------------------------------------------------

        String lessonTitle =
                String.valueOf(
                        lessonMap.get("lessonTitle")
                );

        if (lessonTitle == null ||
                lessonTitle.isBlank() ||
                lessonTitle.equals("null")) {

            throw new RuntimeException(
                    "AI lesson title is missing."
            );
        }


        // -----------------------------------------------------
        // 5. Check duplicate
        // -----------------------------------------------------
        //
        // Because Lesson entity does NOT currently have
        // AI lessonId field, we use title + subtopic.
        //
        // -----------------------------------------------------

        List<Lesson> existingLessons =
                lessonRepository
                        .findBySubtopicId(subtopicId);

        Lesson lesson = existingLessons
                .stream()
                .filter(existing ->
                        existing.getTitle() != null
                        && existing.getTitle()
                                .equalsIgnoreCase(
                                        lessonTitle.trim()
                                )
                )
                .findFirst()
                .orElse(null);


        // -----------------------------------------------------
        // 6. Create new lesson if not exists
        // -----------------------------------------------------

        if (lesson == null) {

            lesson = new Lesson();

            lesson.setTitle(
                    lessonTitle.trim()
            );

            lesson.setDescription(
                    "AI-generated lesson for Grade "
                            + grade
                            + " - "
                            + subject
            );

            lesson.setSubtopic(subtopic);

            lesson.setContents(
                    new ArrayList<>()
            );

            lesson =
                    lessonRepository.save(lesson);

        } else {

            // Existing lesson found.
            // Remove old AI contents before re-importing.

            lessonContentRepository
                    .deleteAll(
                            lessonContentRepository
                                    .findByLessonIdOrderByContentOrderAsc(
                                            lesson.getId()
                                    )
                    );
        }


        // -----------------------------------------------------
        // 7. Get slides
        // -----------------------------------------------------

        Object slidesObject =
                lessonMap.get("slides");

        if (slidesObject instanceof List<?>) {

            List<?> slides =
                    (List<?>) slidesObject;

            int contentOrder = 1;

            for (Object slideObject : slides) {

                Map<?, ?> slide =
                        objectMapper.convertValue(
                                slideObject,
                                Map.class
                        );

                String content =
                        buildSlideContent(slide);

                if (content == null ||
                        content.isBlank()) {

                    continue;
                }

                String slideType =
                        String.valueOf(
                                slide.get("slideType")
                        );

                ContentType contentType =
                        mapContentType(
                                slideType
                        );

                LessonContent lessonContent =
                        LessonContent.builder()
                                .content(content)
                                .contentType(contentType)
                                .contentOrder(contentOrder++)
                                .lesson(lesson)
                                .build();

                lessonContentRepository.save(
                        lessonContent
                );
            }
        }


        // -----------------------------------------------------
        // 8. Return saved lesson
        // -----------------------------------------------------

        return mapToResponse(lesson);
    }


    // =========================================================
    // BUILD SLIDE CONTENT
    // =========================================================

    private String buildSlideContent(
            Map<?, ?> slide
    ) {

        StringBuilder content =
                new StringBuilder();


        // -----------------------------------------------------
        // TITLE
        // -----------------------------------------------------

        Object title =
                slide.get("title");

        if (title != null) {

            content.append(
                    "Title: "
            );

            content.append(title);

            content.append("\n\n");
        }


        // -----------------------------------------------------
        // CONTENT
        // -----------------------------------------------------

        Object slideContent =
                slide.get("content");

        if (slideContent != null) {

            content.append(
                    slideContent
            );

            content.append("\n\n");
        }


        // -----------------------------------------------------
        // LEARNING OBJECTIVES
        // -----------------------------------------------------

        Object objectives =
                slide.get("learningObjectives");

        if (objectives instanceof List<?>) {

            content.append(
                    "Learning Objectives:\n"
            );

            for (Object objective :
                    (List<?>) objectives) {

                content.append(
                        "- "
                );

                content.append(
                        objective
                );

                content.append("\n");
            }

            content.append("\n");
        }


        // -----------------------------------------------------
        // QUESTIONS
        // -----------------------------------------------------

        Object questions =
                slide.get("questions");

        if (questions instanceof List<?>) {

            content.append(
                    "Questions:\n"
            );

            for (Object question :
                    (List<?>) questions) {

                content.append(
                        "- "
                );

                content.append(
                        question
                );

                content.append("\n");
            }

            content.append("\n");
        }


        // -----------------------------------------------------
        // STEPS
        // -----------------------------------------------------

        Object steps =
                slide.get("steps");

        if (steps instanceof List<?>) {

            content.append(
                    "Steps:\n"
            );

            int stepNumber = 1;

            for (Object step :
                    (List<?>) steps) {

                content.append(
                        stepNumber++
                );

                content.append(
                        ". "
                );

                content.append(
                        step
                );

                content.append("\n");
            }

            content.append("\n");
        }


        // -----------------------------------------------------
        // ANSWER
        // -----------------------------------------------------

        Object answer =
                slide.get("answer");

        if (answer != null) {

            content.append(
                    "Answer: "
            );

            content.append(
                    answer
            );

            content.append("\n\n");
        }


        // -----------------------------------------------------
        // FORMULAS
        // -----------------------------------------------------

        Object formulas =
                slide.get("formulas");

        if (formulas instanceof List<?>) {

            content.append(
                    "Formulae:\n"
            );

            for (Object formula :
                    (List<?>) formulas) {

                content.append(
                        "- "
                );

                content.append(
                        formula
                );

                content.append("\n");
            }

            content.append("\n");
        }


        // -----------------------------------------------------
        // INSTRUCTION
        // -----------------------------------------------------

        Object instruction =
                slide.get("instruction");

        if (instruction != null) {

            content.append(
                    "Instruction: "
            );

            content.append(
                    instruction
            );

            content.append("\n\n");
        }


        // -----------------------------------------------------
        // MISTAKES
        // -----------------------------------------------------

        Object mistakes =
                slide.get("mistakes");

        if (mistakes instanceof List<?>) {

            content.append(
                    "Common Mistakes:\n"
            );

            for (Object mistake :
                    (List<?>) mistakes) {

                content.append(
                        "- "
                );

                content.append(
                        mistake
                );

                content.append("\n");
            }

            content.append("\n");
        }


        // -----------------------------------------------------
        // SUMMARY POINTS
        // -----------------------------------------------------

        Object points =
                slide.get("points");

        if (points instanceof List<?>) {

            content.append(
                    "Summary:\n"
            );

            for (Object point :
                    (List<?>) points) {

                content.append(
                        "- "
                );

                content.append(
                        point
                );

                content.append("\n");
            }
        }


        return content
                .toString()
                .trim();
    }


    // =========================================================
    // MAP AI SLIDE TYPE -> ContentType
    // =========================================================

    private ContentType mapContentType(
            String slideType
    ) {

        if (slideType == null) {
            return ContentType.TEXT;
        }

        switch (
                slideType
                        .trim()
                        .toLowerCase()
        ) {

            case "example":
                return ContentType.EXAMPLE;

            case "practice":
            case "review":
            case "question":
                return ContentType.QUESTION;

            case "formula":
                return ContentType.FORMULA;

            case "image":
                return ContentType.IMAGE;

            case "video":
                return ContentType.VIDEO;

            case "title":
            case "objectives":
            case "concept":
            case "section":
            case "common_mistakes":
            case "summary":
            default:
                return ContentType.TEXT;
        }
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