package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.lesson.LessonProgressResponse;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.service.LessonProgressService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lesson-progress")
@RequiredArgsConstructor
public class LessonProgressController {

    private final LessonProgressService lessonProgressService;

    private final UserRepository userRepository;


    // =========================================================
    // START LESSON
    // =========================================================
    //
    // POST /api/lesson-progress/lesson/{lessonId}/start
    //
    // Starts progress for the authenticated student.
    //
    // =========================================================

    @PostMapping("/lesson/{lessonId}/start")
    public ResponseEntity<LessonProgressResponse> startLesson(
            @PathVariable Long lessonId
    ) {

        Long userId =
                getAuthenticatedUserId();

        LessonProgressResponse response =
                lessonProgressService.startLesson(
                        userId,
                        lessonId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // UPDATE LESSON PROGRESS
    // =========================================================
    //
    // PATCH /api/lesson-progress/lesson/{lessonId}
    //
    // Example:
    //
    // {
    //     "progressPercentage": 65.5
    // }
    //
    // =========================================================

    @PatchMapping("/lesson/{lessonId}")
    public ResponseEntity<LessonProgressResponse>
    updateProgress(
            @PathVariable Long lessonId,
            @RequestParam Double progressPercentage
    ) {

        Long userId =
                getAuthenticatedUserId();

        LessonProgressResponse response =
                lessonProgressService.updateProgress(
                        userId,
                        lessonId,
                        progressPercentage
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // COMPLETE LESSON
    // =========================================================
    //
    // POST /api/lesson-progress/lesson/{lessonId}/complete
    //
    // =========================================================

    @PostMapping("/lesson/{lessonId}/complete")
    public ResponseEntity<LessonProgressResponse>
    completeLesson(
            @PathVariable Long lessonId
    ) {

        Long userId =
                getAuthenticatedUserId();

        LessonProgressResponse response =
                lessonProgressService.completeLesson(
                        userId,
                        lessonId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET SINGLE LESSON PROGRESS
    // =========================================================
    //
    // GET /api/lesson-progress/lesson/{lessonId}
    //
    // =========================================================

    @GetMapping("/lesson/{lessonId}")
    public ResponseEntity<LessonProgressResponse>
    getProgress(
            @PathVariable Long lessonId
    ) {

        Long userId =
                getAuthenticatedUserId();

        LessonProgressResponse response =
                lessonProgressService.getProgress(
                        userId,
                        lessonId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET ALL CURRENT USER LESSON PROGRESS
    // =========================================================
    //
    // GET /api/lesson-progress
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<LessonProgressResponse>>
    getUserProgress() {

        Long userId =
                getAuthenticatedUserId();

        List<LessonProgressResponse> progress =
                lessonProgressService.getUserProgress(
                        userId
                );

        return ResponseEntity.ok(progress);
    }


    // =========================================================
    // RESET SINGLE LESSON PROGRESS
    // =========================================================
    //
    // POST /api/lesson-progress/lesson/{lessonId}/reset
    //
    // =========================================================

    @PostMapping("/lesson/{lessonId}/reset")
    public ResponseEntity<LessonProgressResponse>
    resetProgress(
            @PathVariable Long lessonId
    ) {

        Long userId =
                getAuthenticatedUserId();

        LessonProgressResponse response =
                lessonProgressService.resetProgress(
                        userId,
                        lessonId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // DELETE SINGLE LESSON PROGRESS
    // =========================================================
    //
    // DELETE /api/lesson-progress/lesson/{lessonId}
    //
    // =========================================================

    @DeleteMapping("/lesson/{lessonId}")
    public ResponseEntity<String> deleteProgress(
            @PathVariable Long lessonId
    ) {

        Long userId =
                getAuthenticatedUserId();

        lessonProgressService.deleteProgress(
                userId,
                lessonId
        );

        return ResponseEntity.ok(
                "Lesson progress deleted successfully."
        );
    }


    // =========================================================
    // GET AUTHENTICATED USER ID
    // =========================================================

    private Long getAuthenticatedUserId() {

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();


        if (authentication == null ||
                !authentication.isAuthenticated() ||
                authentication.getName() == null ||
                authentication.getName().isBlank()) {

            throw new RuntimeException(
                    "Authenticated user not found"
            );
        }


        String email =
                authentication
                        .getName()
                        .trim()
                        .toLowerCase();


        return userRepository
                .findByEmail(email)
                .map(User::getId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Authenticated user not found"
                        )
                );
    }
}