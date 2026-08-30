package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.lesson.LessonRequest;
import com.mathmentor.aibackend.dto.lesson.LessonResponse;
import com.mathmentor.aibackend.dto.lesson.LessonSearchRequest;
import com.mathmentor.aibackend.service.LessonService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lessons")
@RequiredArgsConstructor
public class LessonController {

    private final LessonService lessonService;


    // =========================================================
    // CREATE LESSON
    // =========================================================
    //
    // POST /api/lessons
    //
    // Example:
    //
    // {
    //     "title": "Introduction to Algebra",
    //     "description": "Basic algebra concepts",
    //     "subtopicId": 1
    // }
    //
    // =========================================================

    @PostMapping
    public ResponseEntity<LessonResponse> createLesson(
            @RequestBody LessonRequest request
    ) {

        LessonResponse response =
                lessonService.createLesson(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GET ALL LESSONS
    // =========================================================
    //
    // GET /api/lessons
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<LessonResponse>>
    getAllLessons() {

        List<LessonResponse> lessons =
                lessonService.getAllLessons();

        return ResponseEntity.ok(lessons);
    }


    // =========================================================
    // GET LESSON BY ID
    // =========================================================
    //
    // GET /api/lessons/{lessonId}
    //
    // =========================================================

    @GetMapping("/{lessonId}")
    public ResponseEntity<LessonResponse> getLessonById(
            @PathVariable Long lessonId
    ) {

        LessonResponse response =
                lessonService.getLessonById(lessonId);

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET LESSONS BY SUBTOPIC
    // =========================================================
    //
    // GET /api/lessons/subtopic/{subtopicId}
    //
    // =========================================================

    @GetMapping("/subtopic/{subtopicId}")
    public ResponseEntity<List<LessonResponse>>
    getLessonsBySubtopic(
            @PathVariable Long subtopicId
    ) {

        List<LessonResponse> lessons =
                lessonService.getLessonsBySubtopic(
                        subtopicId
                );

        return ResponseEntity.ok(lessons);
    }


    // =========================================================
    // SEARCH LESSONS
    // =========================================================
    //
    // POST /api/lessons/search
    //
    // Example:
    //
    // {
    //     "keyword": "algebra",
    //     "gradeId": 1,
    //     "subjectId": 1,
    //     "topicId": 1,
    //     "subtopicId": 1
    // }
    //
    // =========================================================

    @PostMapping("/search")
    public ResponseEntity<List<LessonResponse>>
    searchLessons(
            @RequestBody LessonSearchRequest request
    ) {

        List<LessonResponse> lessons =
                lessonService.searchLessons(request);

        return ResponseEntity.ok(lessons);
    }


    // =========================================================
    // UPDATE LESSON
    // =========================================================
    //
    // PUT /api/lessons/{lessonId}
    //
    // =========================================================

    @PutMapping("/{lessonId}")
    public ResponseEntity<LessonResponse> updateLesson(
            @PathVariable Long lessonId,
            @RequestBody LessonRequest request
    ) {

        LessonResponse response =
                lessonService.updateLesson(
                        lessonId,
                        request
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // DELETE LESSON
    // =========================================================
    //
    // DELETE /api/lessons/{lessonId}
    //
    // =========================================================

    @DeleteMapping("/{lessonId}")
    public ResponseEntity<String> deleteLesson(
            @PathVariable Long lessonId
    ) {

        lessonService.deleteLesson(lessonId);

        return ResponseEntity.ok(
                "Lesson deleted successfully."
        );
    }


    // =========================================================
    // CHECK LESSON EXISTS
    // =========================================================
    //
    // GET /api/lessons/{lessonId}/exists
    //
    // =========================================================

    @GetMapping("/{lessonId}/exists")
    public ResponseEntity<Boolean> lessonExists(
            @PathVariable Long lessonId
    ) {

        boolean exists =
                lessonService.lessonExists(lessonId);

        return ResponseEntity.ok(exists);
    }
}