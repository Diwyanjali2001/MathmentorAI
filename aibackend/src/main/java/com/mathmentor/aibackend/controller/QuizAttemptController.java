package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.quiz.QuizAttemptResponse;
import com.mathmentor.aibackend.dto.quiz.QuizResultResponse;
import com.mathmentor.aibackend.dto.quiz.QuizSubmissionRequest;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.service.QuizAttemptService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz-attempts")
@RequiredArgsConstructor
public class QuizAttemptController {

    private final QuizAttemptService quizAttemptService;

    private final UserRepository userRepository;


    // =========================================================
    // SUBMIT QUIZ
    // =========================================================
    //
    // POST /api/quiz-attempts
    //
    // Authenticated student.
    //
    // Normal quiz:
    //
    // {
    //     "quizId": 1,
    //     "quizType": "PRACTICE",
    //     "answers": [
    //         {
    //             "questionId": 1,
    //             "selectedAnswer": "B"
    //         }
    //     ]
    // }
    //
    // Mixed quiz:
    //
    // {
    //     "quizId": null,
    //     "quizType": "MIXED",
    //     "answers": [
    //         {
    //             "questionId": 5,
    //             "selectedAnswer": "A"
    //         }
    //     ]
    // }
    //
    // =========================================================

    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<QuizResultResponse> submitQuiz(
            @RequestBody QuizSubmissionRequest request
    ) {

        Long userId =
                getAuthenticatedUserId();

        QuizResultResponse response =
                quizAttemptService.submitQuiz(
                        userId,
                        request
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET CURRENT USER ATTEMPTS
    // =========================================================
    //
    // GET /api/quiz-attempts/my
    //
    // =========================================================

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<QuizAttemptResponse>>
    getMyAttempts() {

        Long userId =
                getAuthenticatedUserId();

        List<QuizAttemptResponse> attempts =
                quizAttemptService.getUserAttempts(
                        userId
                );

        return ResponseEntity.ok(attempts);
    }


    // =========================================================
    // GET CURRENT USER MIXED QUIZ ATTEMPTS
    // =========================================================
    //
    // GET /api/quiz-attempts/my/mixed
    //
    // =========================================================

    @GetMapping("/my/mixed")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<QuizAttemptResponse>>
    getMyMixedQuizAttempts() {

        Long userId =
                getAuthenticatedUserId();

        List<QuizAttemptResponse> attempts =
                quizAttemptService
                        .getUserMixedQuizAttempts(
                                userId
                        );

        return ResponseEntity.ok(attempts);
    }


    // =========================================================
    // GET CURRENT USER ATTEMPTS FOR ONE QUIZ
    // =========================================================
    //
    // GET /api/quiz-attempts/my/quiz/{quizId}
    //
    // =========================================================

    @GetMapping("/my/quiz/{quizId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<QuizAttemptResponse>>
    getMyQuizAttempts(
            @PathVariable Long quizId
    ) {

        Long userId =
                getAuthenticatedUserId();

        List<QuizAttemptResponse> attempts =
                quizAttemptService
                        .getUserQuizAttempts(
                                userId,
                                quizId
                        );

        return ResponseEntity.ok(attempts);
    }


    // =========================================================
    // GET ATTEMPT BY ID
    // =========================================================
    //
    // GET /api/quiz-attempts/{attemptId}
    //
    // Student can request own attempt.
    // Teacher can access attempts for reporting.
    //
    // =========================================================

    @GetMapping("/{attemptId}")
    public ResponseEntity<QuizAttemptResponse>
    getAttemptById(
            @PathVariable Long attemptId
    ) {

        QuizAttemptResponse response =
                quizAttemptService.getAttemptById(
                        attemptId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET ALL ATTEMPTS FOR A QUIZ
    // =========================================================
    //
    // GET /api/quiz-attempts/quiz/{quizId}
    //
    // Teacher only.
    //
    // Useful for student performance analysis.
    //
    // =========================================================

    @GetMapping("/quiz/{quizId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<QuizAttemptResponse>>
    getQuizAttempts(
            @PathVariable Long quizId
    ) {

        List<QuizAttemptResponse> attempts =
                quizAttemptService.getQuizAttempts(
                        quizId
                );

        return ResponseEntity.ok(attempts);
    }


    // =========================================================
    // GET ALL ATTEMPTS FOR A USER
    // =========================================================
    //
    // GET /api/quiz-attempts/user/{userId}
    //
    // Teacher only.
    //
    // =========================================================

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<QuizAttemptResponse>>
    getUserAttempts(
            @PathVariable Long userId
    ) {

        List<QuizAttemptResponse> attempts =
                quizAttemptService.getUserAttempts(
                        userId
                );

        return ResponseEntity.ok(attempts);
    }


    // =========================================================
    // GET USER ATTEMPTS FOR SPECIFIC QUIZ
    // =========================================================
    //
    // GET /api/quiz-attempts/user/{userId}/quiz/{quizId}
    //
    // Teacher only.
    //
    // =========================================================

    @GetMapping("/user/{userId}/quiz/{quizId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<QuizAttemptResponse>>
    getUserQuizAttempts(
            @PathVariable Long userId,
            @PathVariable Long quizId
    ) {

        List<QuizAttemptResponse> attempts =
                quizAttemptService.getUserQuizAttempts(
                        userId,
                        quizId
                );

        return ResponseEntity.ok(attempts);
    }


    // =========================================================
    // DELETE ATTEMPT
    // =========================================================
    //
    // DELETE /api/quiz-attempts/{attemptId}
    //
    // Teacher only.
    //
    // =========================================================

    @DeleteMapping("/{attemptId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String> deleteAttempt(
            @PathVariable Long attemptId
    ) {

        quizAttemptService.deleteAttempt(
                attemptId
        );

        return ResponseEntity.ok(
                "Quiz attempt deleted successfully."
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
