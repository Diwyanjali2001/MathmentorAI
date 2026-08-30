package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.lesson.LessonContentRequest;
import com.mathmentor.aibackend.dto.lesson.LessonContentResponse;

import com.mathmentor.aibackend.entity.Lesson;
import com.mathmentor.aibackend.entity.LessonContent;

import com.mathmentor.aibackend.enums.ContentType;

import com.mathmentor.aibackend.repository.LessonContentRepository;
import com.mathmentor.aibackend.repository.LessonRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LessonContentService {

    private final LessonContentRepository lessonContentRepository;
    private final LessonRepository lessonRepository;


    // =========================================================
    // CREATE CONTENT
    // =========================================================

    public LessonContentResponse createContent(
            LessonContentRequest request
    ) {

        Lesson lesson = lessonRepository
                .findById(request.getLessonId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Lesson not found with id: "
                                        + request.getLessonId()
                        )
                );

        ContentType contentType =
                parseContentType(request.getContentType());

        LessonContent content = new LessonContent();

        content.setLesson(lesson);

        content.setContent(
                request.getContent()
        );

        content.setContentType(
                contentType
        );

        content.setContentOrder(
                request.getDisplayOrder()
        );

        LessonContent savedContent =
                lessonContentRepository.save(content);

        return mapToResponse(savedContent);
    }


    // =========================================================
    // GET CONTENT BY ID
    // =========================================================

    public LessonContentResponse getContentById(
            Long contentId
    ) {

        LessonContent content =
                lessonContentRepository
                        .findById(contentId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Lesson content not found with id: "
                                                + contentId
                                )
                        );

        return mapToResponse(content);
    }


    // =========================================================
    // GET ALL CONTENT
    // =========================================================

    public List<LessonContentResponse> getAllContent() {

        return lessonContentRepository
                .findAll()
                .stream()
                .sorted(
                        (a, b) -> compareOrder(
                                a.getContentOrder(),
                                b.getContentOrder()
                        )
                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET CONTENT BY LESSON
    // =========================================================

    public List<LessonContentResponse> getContentByLesson(
            Long lessonId
    ) {

        if (!lessonRepository.existsById(lessonId)) {

            throw new RuntimeException(
                    "Lesson not found with id: "
                            + lessonId
            );
        }

        return lessonContentRepository
                .findByLessonIdOrderByContentOrderAsc(
                        lessonId
                )
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // UPDATE CONTENT
    // =========================================================

    public LessonContentResponse updateContent(
            Long contentId,
            LessonContentRequest request
    ) {

        LessonContent content =
                lessonContentRepository
                        .findById(contentId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Lesson content not found with id: "
                                                + contentId
                                )
                        );

        Lesson lesson = lessonRepository
                .findById(request.getLessonId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Lesson not found with id: "
                                        + request.getLessonId()
                        )
                );

        ContentType contentType =
                parseContentType(request.getContentType());

        content.setLesson(lesson);

        content.setContent(
                request.getContent()
        );

        content.setContentType(
                contentType
        );

        content.setContentOrder(
                request.getDisplayOrder()
        );

        LessonContent updatedContent =
                lessonContentRepository.save(content);

        return mapToResponse(updatedContent);
    }


    // =========================================================
    // DELETE CONTENT
    // =========================================================

    public void deleteContent(Long contentId) {

        LessonContent content =
                lessonContentRepository
                        .findById(contentId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Lesson content not found with id: "
                                                + contentId
                                )
                        );

        lessonContentRepository.delete(content);
    }


    // =========================================================
    // CHECK CONTENT EXISTS
    // =========================================================

    public boolean contentExists(Long contentId) {

        return lessonContentRepository
                .existsById(contentId);
    }


    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private LessonContentResponse mapToResponse(
            LessonContent content
    ) {

        return new LessonContentResponse(

                content.getId(),

                content.getLesson().getId(),

                content.getContent(),

                content.getContentType().name(),

                content.getContentOrder()
        );
    }


    // =========================================================
    // PARSE CONTENT TYPE
    // =========================================================

    private ContentType parseContentType(
            String contentType
    ) {

        if (contentType == null ||
                contentType.isBlank()) {

            throw new RuntimeException(
                    "Content type is required"
            );
        }

        try {

            return ContentType.valueOf(
                    contentType
                            .trim()
                            .toUpperCase()
            );

        } catch (IllegalArgumentException e) {

            throw new RuntimeException(
                    "Invalid content type: "
                            + contentType
            );
        }
    }


    // =========================================================
    // SORT CONTENT ORDER
    // =========================================================

    private int compareOrder(
            Integer first,
            Integer second
    ) {

        int firstOrder =
                first == null
                        ? Integer.MAX_VALUE
                        : first;

        int secondOrder =
                second == null
                        ? Integer.MAX_VALUE
                        : second;

        return Integer.compare(
                firstOrder,
                secondOrder
        );
    }
}