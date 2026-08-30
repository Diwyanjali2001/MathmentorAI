package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.lesson.LessonContentRequest;
import com.mathmentor.aibackend.dto.lesson.LessonContentResponse;
import com.mathmentor.aibackend.service.LessonContentService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lesson-content")
@RequiredArgsConstructor
public class LessonContentController {

    private final LessonContentService lessonContentService;


    // =========================================================
    // CREATE LESSON CONTENT
    // =========================================================
    //
    // POST /api/lesson-content
    //
    // Example:
    //
    // {
    //     "lessonId": 1,
    //     "contentType": "TEXT",
    //     "content": "Algebra is...",
    //     "contentOrder": 1
    // }
    //
    // =========================================================

    @PostMapping
    public ResponseEntity<LessonContentResponse> createContent(
            @RequestBody LessonContentRequest request
    ) {

        LessonContentResponse response =
                lessonContentService.createContent(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GET CONTENT BY ID
    // =========================================================
    //
    // GET /api/lesson-content/{contentId}
    //
    // =========================================================

    @GetMapping("/{contentId}")
    public ResponseEntity<LessonContentResponse> getContentById(
            @PathVariable Long contentId
    ) {

        LessonContentResponse response =
                lessonContentService.getContentById(
                        contentId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET ALL CONTENT
    // =========================================================
    //
    // GET /api/lesson-content
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<LessonContentResponse>>
    getAllContent() {

        List<LessonContentResponse> content =
                lessonContentService.getAllContent();

        return ResponseEntity.ok(content);
    }


    // =========================================================
    // GET CONTENT BY LESSON
    // =========================================================
    //
    // GET /api/lesson-content/lesson/{lessonId}
    //
    // =========================================================

    @GetMapping("/lesson/{lessonId}")
    public ResponseEntity<List<LessonContentResponse>>
    getContentByLesson(
            @PathVariable Long lessonId
    ) {

        List<LessonContentResponse> content =
                lessonContentService.getContentByLesson(
                        lessonId
                );

        return ResponseEntity.ok(content);
    }


    // =========================================================
    // UPDATE CONTENT
    // =========================================================
    //
    // PUT /api/lesson-content/{contentId}
    //
    // =========================================================

    @PutMapping("/{contentId}")
    public ResponseEntity<LessonContentResponse> updateContent(
            @PathVariable Long contentId,
            @RequestBody LessonContentRequest request
    ) {

        LessonContentResponse response =
                lessonContentService.updateContent(
                        contentId,
                        request
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // DELETE CONTENT
    // =========================================================
    //
    // DELETE /api/lesson-content/{contentId}
    //
    // =========================================================

    @DeleteMapping("/{contentId}")
    public ResponseEntity<String> deleteContent(
            @PathVariable Long contentId
    ) {

        lessonContentService.deleteContent(
                contentId
        );

        return ResponseEntity.ok(
                "Lesson content deleted successfully."
        );
    }


    // =========================================================
    // CHECK CONTENT EXISTS
    // =========================================================
    //
    // GET /api/lesson-content/{contentId}/exists
    //
    // =========================================================

    @GetMapping("/{contentId}/exists")
    public ResponseEntity<Boolean> contentExists(
            @PathVariable Long contentId
    ) {

        boolean exists =
                lessonContentService.contentExists(
                        contentId
                );

        return ResponseEntity.ok(exists);
    }
}