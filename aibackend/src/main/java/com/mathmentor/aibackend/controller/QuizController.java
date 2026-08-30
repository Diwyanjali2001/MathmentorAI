package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.quiz.QuizRequest;
import com.mathmentor.aibackend.dto.quiz.QuizResponse;
import com.mathmentor.aibackend.enums.DifficultyLevel;
import com.mathmentor.aibackend.service.QuizService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;


    // =========================================================
    // CREATE QUIZ
    // =========================================================
    //
    // POST /api/quizzes
    //
    // Teacher/Admin only
    //
    // Example:
    //
    // {
    //     "title": "Algebra Basics",
    //     "description": "Basic algebra practice quiz",
    //     "subtopicId": 1,
    //     "difficultyLevel": "EASY"
    // }
    //
    // =========================================================

    @PostMapping
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<QuizResponse> createQuiz(
            @RequestBody QuizRequest request
    ) {

        QuizResponse response =
                quizService.createQuiz(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GET ALL QUIZZES
    // =========================================================
    //
    // GET /api/quizzes
    //
    // Authenticated users
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<QuizResponse>> getAllQuizzes() {

        List<QuizResponse> quizzes =
                quizService.getAllQuizzes();

        return ResponseEntity.ok(quizzes);
    }


    // =========================================================
    // GET QUIZ BY ID
    // =========================================================
    //
    // GET /api/quizzes/{quizId}
    //
    // =========================================================

    @GetMapping("/{quizId}")
    public ResponseEntity<QuizResponse> getQuizById(
            @PathVariable Long quizId
    ) {

        QuizResponse response =
                quizService.getQuizById(
                        quizId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET QUIZZES BY SUBTOPIC
    // =========================================================
    //
    // GET /api/quizzes/subtopic/{subtopicId}
    //
    // =========================================================

    @GetMapping("/subtopic/{subtopicId}")
    public ResponseEntity<List<QuizResponse>>
    getQuizzesBySubtopic(
            @PathVariable Long subtopicId
    ) {

        List<QuizResponse> quizzes =
                quizService.getQuizzesBySubtopic(
                        subtopicId
                );

        return ResponseEntity.ok(quizzes);
    }


    // =========================================================
    // GET QUIZZES BY DIFFICULTY
    // =========================================================
    //
    // GET /api/quizzes/difficulty/{difficultyLevel}
    //
    // Example:
    //
    // GET /api/quizzes/difficulty/EASY
    //
    // =========================================================

    @GetMapping("/difficulty/{difficultyLevel}")
    public ResponseEntity<List<QuizResponse>>
    getQuizzesByDifficulty(
            @PathVariable DifficultyLevel difficultyLevel
    ) {

        List<QuizResponse> quizzes =
                quizService.getQuizzesByDifficulty(
                        difficultyLevel
                );

        return ResponseEntity.ok(quizzes);
    }


    // =========================================================
    // GET QUIZZES BY SUBTOPIC + DIFFICULTY
    // =========================================================
    //
    // GET /api/quizzes/subtopic/{subtopicId}/difficulty/{difficultyLevel}
    //
    // =========================================================

    @GetMapping(
            "/subtopic/{subtopicId}/difficulty/{difficultyLevel}"
    )
    public ResponseEntity<List<QuizResponse>>
    getQuizzesBySubtopicAndDifficulty(
            @PathVariable Long subtopicId,
            @PathVariable DifficultyLevel difficultyLevel
    ) {

        List<QuizResponse> quizzes =
                quizService.getQuizzesBySubtopicAndDifficulty(
                        subtopicId,
                        difficultyLevel
                );

        return ResponseEntity.ok(quizzes);
    }


    // =========================================================
    // SEARCH QUIZZES
    // =========================================================
    //
    // GET /api/quizzes/search?keyword=algebra
    //
    // =========================================================

    @GetMapping("/search")
    public ResponseEntity<List<QuizResponse>>
    searchQuizzes(
            @RequestParam(required = false) String keyword
    ) {

        List<QuizResponse> quizzes =
                quizService.searchQuizzes(
                        keyword
                );

        return ResponseEntity.ok(quizzes);
    }


    // =========================================================
    // UPDATE QUIZ
    // =========================================================
    //
    // PUT /api/quizzes/{quizId}
    //
    // Teacher/Admin only
    //
    // =========================================================

    @PutMapping("/{quizId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<QuizResponse> updateQuiz(
            @PathVariable Long quizId,
            @RequestBody QuizRequest request
    ) {

        QuizResponse response =
                quizService.updateQuiz(
                        quizId,
                        request
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // DELETE QUIZ
    // =========================================================
    //
    // DELETE /api/quizzes/{quizId}
    //
    // Teacher/Admin only
    //
    // =========================================================

    @DeleteMapping("/{quizId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String> deleteQuiz(
            @PathVariable Long quizId
    ) {

        quizService.deleteQuiz(
                quizId
        );

        return ResponseEntity.ok(
                "Quiz deleted successfully."
        );
    }


    // =========================================================
    // CHECK QUIZ EXISTS
    // =========================================================
    //
    // GET /api/quizzes/{quizId}/exists
    //
    // =========================================================

    @GetMapping("/{quizId}/exists")
    public ResponseEntity<Boolean> quizExists(
            @PathVariable Long quizId
    ) {

        boolean exists =
                quizService.quizExists(
                        quizId
                );

        return ResponseEntity.ok(
                exists
        );
    }
}