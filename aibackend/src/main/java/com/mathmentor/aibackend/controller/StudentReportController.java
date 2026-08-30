package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.lesson.LessonProgressResponse;
import com.mathmentor.aibackend.dto.progress.StudentReportResponse;
import com.mathmentor.aibackend.dto.quiz.QuizAttemptResponse;
import com.mathmentor.aibackend.dto.weaktopic.WeakTopicResponse;

import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.service.StudentReportService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student-reports")
@RequiredArgsConstructor
public class StudentReportController {

    private final StudentReportService studentReportService;

    private final UserRepository userRepository;


    // =========================================================
    // GET CURRENT STUDENT COMPLETE REPORT
    // =========================================================
    //
    // GET /api/student-reports/my
    //
    // Student dashboard/report.
    //
    // =========================================================

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<StudentReportResponse>
    getMyReport() {

        Long userId =
                getAuthenticatedUserId();

        StudentReportResponse response =
                studentReportService.getStudentReport(
                        userId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET STUDENT COMPLETE REPORT BY USER ID
    // =========================================================
    //
    // GET /api/student-reports/student/{userId}
    //
    // Teacher/Admin only.
    //
    // =========================================================

    @GetMapping("/student/{userId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<StudentReportResponse>
    getStudentReport(
            @PathVariable Long userId
    ) {

        StudentReportResponse response =
                studentReportService.getStudentReport(
                        userId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET CURRENT STUDENT WEAK TOPICS
    // =========================================================
    //
    // GET /api/student-reports/my/weak-topics
    //
    // =========================================================

    @GetMapping("/my/weak-topics")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<WeakTopicResponse>>
    getMyWeakTopics() {

        Long userId =
                getAuthenticatedUserId();

        List<WeakTopicResponse> weakTopics =
                studentReportService.getStudentWeakTopics(
                        userId
                );

        return ResponseEntity.ok(
                weakTopics
        );
    }


    // =========================================================
    // GET STUDENT WEAK TOPICS BY USER ID
    // =========================================================
    //
    // GET /api/student-reports/student/{userId}/weak-topics
    //
    // Teacher/Admin only.
    //
    // =========================================================

    @GetMapping("/student/{userId}/weak-topics")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<WeakTopicResponse>>
    getStudentWeakTopics(
            @PathVariable Long userId
    ) {

        List<WeakTopicResponse> weakTopics =
                studentReportService.getStudentWeakTopics(
                        userId
                );

        return ResponseEntity.ok(
                weakTopics
        );
    }


    // =========================================================
    // GET CURRENT STUDENT QUIZ HISTORY
    // =========================================================
    //
    // GET /api/student-reports/my/quiz-history
    //
    // =========================================================

    @GetMapping("/my/quiz-history")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<QuizAttemptResponse>>
    getMyQuizHistory() {

        Long userId =
                getAuthenticatedUserId();

        List<QuizAttemptResponse> history =
                studentReportService.getQuizHistory(
                        userId
                );

        return ResponseEntity.ok(
                history
        );
    }


    // =========================================================
    // GET STUDENT QUIZ HISTORY BY USER ID
    // =========================================================
    //
    // GET /api/student-reports/student/{userId}/quiz-history
    //
    // Teacher/Admin only.
    //
    // =========================================================

    @GetMapping("/student/{userId}/quiz-history")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<QuizAttemptResponse>>
    getQuizHistory(
            @PathVariable Long userId
    ) {

        List<QuizAttemptResponse> history =
                studentReportService.getQuizHistory(
                        userId
                );

        return ResponseEntity.ok(
                history
        );
    }


    // =========================================================
    // GET CURRENT STUDENT LESSON HISTORY
    // =========================================================
    //
    // GET /api/student-reports/my/lesson-history
    //
    // =========================================================

    @GetMapping("/my/lesson-history")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<LessonProgressResponse>>
    getMyLessonHistory() {

        Long userId =
                getAuthenticatedUserId();

        List<LessonProgressResponse> history =
                studentReportService.getLessonHistory(
                        userId
                );

        return ResponseEntity.ok(
                history
        );
    }


    // =========================================================
    // GET STUDENT LESSON HISTORY BY USER ID
    // =========================================================
    //
    // GET /api/student-reports/student/{userId}/lesson-history
    //
    // Teacher/Admin only.
    //
    // =========================================================

    @GetMapping("/student/{userId}/lesson-history")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<LessonProgressResponse>>
    getLessonHistory(
            @PathVariable Long userId
    ) {

        List<LessonProgressResponse> history =
                studentReportService.getLessonHistory(
                        userId
                );

        return ResponseEntity.ok(
                history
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