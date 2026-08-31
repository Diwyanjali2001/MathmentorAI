package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.service.AILessonService;
import com.mathmentor.aibackend.service.LessonService;
import com.mathmentor.aibackend.dto.lesson.LessonResponse;

import lombok.RequiredArgsConstructor;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/lessons/ai")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AILessonController {

    private final AILessonService aiLessonService;
    private final LessonService lessonService;

    // =========================================================
    // GET ALL AI LESSONS
    // =========================================================

    @GetMapping(
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> getLessons(
            @RequestParam Integer grade,
            @RequestParam(defaultValue = "algebra")
            String subject,
            @RequestParam(defaultValue = "en")
            String language
    ) {

        String lessons = aiLessonService.getLessons(
                grade,
                subject,
                language
        );

        return ResponseEntity.ok(lessons);
    }

    // =========================================================
    // GET SINGLE AI LESSON
    // =========================================================

    @GetMapping(
            value = "/{lessonId}",
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<String> getLesson(
            @PathVariable String lessonId,
            @RequestParam Integer grade,
            @RequestParam(defaultValue = "algebra")
            String subject,
            @RequestParam(defaultValue = "en")
            String language
    ) {

        String lesson = aiLessonService.getLesson(
                lessonId,
                grade,
                subject,
                language
        );

        return ResponseEntity.ok(lesson);
    }

    // =========================================================
    // IMPORT AI LESSON INTO DATABASE
    // =========================================================

    @PostMapping(
            value = "/import",
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    public ResponseEntity<?> importAILesson(
            @RequestParam String lessonId,
            @RequestParam Integer grade,
            @RequestParam String subject,
            @RequestParam String language,
            @RequestParam Long subtopicId
    ) {

        try {

            LessonResponse response =
                    lessonService.importAILessonToDatabase(
                            lessonId,
                            grade,
                            subject,
                            language,
                            subtopicId
                    );

            return ResponseEntity.ok(response);

        } catch (Exception e) {

            return ResponseEntity
                    .badRequest()
                    .body(
                            "Failed to import AI lesson: "
                                    + e.getMessage()
                    );
        }
    }
}