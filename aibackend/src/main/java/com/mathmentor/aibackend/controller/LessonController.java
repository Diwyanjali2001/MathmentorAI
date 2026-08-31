package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.entity.Lesson;
import com.mathmentor.aibackend.entity.LessonContent;
import com.mathmentor.aibackend.repository.LessonContentRepository;
import com.mathmentor.aibackend.repository.LessonRepository;
import com.mathmentor.aibackend.service.LessonService;
import com.mathmentor.aibackend.dto.lesson.LessonResponse;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lessons")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class LessonController {

    private final LessonRepository lessonRepository;

    private final LessonContentRepository lessonContentRepository;

    private final LessonService lessonService;


    // =========================================================
    // GET ALL LESSONS
    // =========================================================

    @GetMapping
    public ResponseEntity<List<Lesson>> getAllLessons() {

        List<Lesson> lessons = lessonRepository.findAll();

        return ResponseEntity.ok(lessons);
    }


    // =========================================================
    // GET LESSON BY ID
    // =========================================================

    @GetMapping("/{lessonId}")
    public ResponseEntity<?> getLessonById(
            @PathVariable Long lessonId
    ) {

        return lessonRepository.findById(lessonId)
                .map(lesson -> ResponseEntity.ok(lesson))
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }


    // =========================================================
    // GET LESSON CONTENT
    // =========================================================

    @GetMapping("/{lessonId}/content")
    public ResponseEntity<?> getLessonContent(
            @PathVariable Long lessonId
    ) {

        if (!lessonRepository.existsById(lessonId)) {
            return ResponseEntity.notFound().build();
        }

        List<LessonContent> contents =
                lessonContentRepository
                        .findByLessonIdOrderByContentOrderAsc(lessonId);

        return ResponseEntity.ok(contents);
    }


    // =========================================================
    // GET LESSON + CONTENT
    // =========================================================

    @GetMapping("/{lessonId}/full")
    public ResponseEntity<?> getFullLesson(
            @PathVariable Long lessonId
    ) {

        return lessonRepository.findById(lessonId)
                .map(lesson -> {

                    List<LessonContent> contents =
                            lessonContentRepository
                                    .findByLessonIdOrderByContentOrderAsc(
                                            lessonId
                                    );

                    lesson.setContents(contents);

                    return ResponseEntity.ok(lesson);
                })
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }


    // =========================================================
    // CREATE LESSON
    // =========================================================

    @PostMapping
    public ResponseEntity<Lesson> createLesson(
            @RequestBody Lesson lesson
    ) {

        Lesson savedLesson =
                lessonRepository.save(lesson);

        return ResponseEntity.ok(savedLesson);
    }


    // =========================================================
    // UPDATE LESSON
    // =========================================================

    @PutMapping("/{lessonId}")
    public ResponseEntity<?> updateLesson(
            @PathVariable Long lessonId,
            @RequestBody Lesson updatedLesson
    ) {

        return lessonRepository.findById(lessonId)
                .map(existingLesson -> {

                    existingLesson.setTitle(
                            updatedLesson.getTitle()
                    );

                    existingLesson.setDescription(
                            updatedLesson.getDescription()
                    );

                    if (updatedLesson.getSubtopic() != null) {

                        existingLesson.setSubtopic(
                                updatedLesson.getSubtopic()
                        );
                    }

                    Lesson savedLesson =
                            lessonRepository.save(existingLesson);

                    return ResponseEntity.ok(savedLesson);
                })
                .orElseGet(() ->
                        ResponseEntity.notFound().build()
                );
    }


    // =========================================================
    // DELETE LESSON
    // =========================================================

    @DeleteMapping("/{lessonId}")
    public ResponseEntity<?> deleteLesson(
            @PathVariable Long lessonId
    ) {

        if (!lessonRepository.existsById(lessonId)) {
            return ResponseEntity.notFound().build();
        }

        lessonRepository.deleteById(lessonId);

        return ResponseEntity.ok(
                "Lesson deleted successfully"
        );
    }


    // =========================================================
    // CHECK LESSON EXISTS
    // =========================================================

    @GetMapping("/{lessonId}/exists")
    public ResponseEntity<Boolean> lessonExists(
            @PathVariable Long lessonId
    ) {

        return ResponseEntity.ok(
                lessonRepository.existsById(lessonId)
        );
    }


    // =========================================================
    // IMPORT AI LESSON INTO DATABASE
    // =========================================================

//     @PostMapping("/ai/import")
//     public ResponseEntity<?> importAILesson(

//             @RequestParam String lessonId,

//             @RequestParam Integer grade,

//             @RequestParam String subject,

//             @RequestParam String language,

//             @RequestParam Long subtopicId

//     ) {

//         try {

//             LessonResponse response =
//                     lessonService.importAILessonToDatabase(
//                             lessonId,
//                             grade,
//                             subject,
//                             language,
//                             subtopicId
//                     );

//             return ResponseEntity.ok(response);

//         } catch (Exception e) {

//             return ResponseEntity
//                     .badRequest()
//                     .body(e.getMessage());
//         }
//     }

}