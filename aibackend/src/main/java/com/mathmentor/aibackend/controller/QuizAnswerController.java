package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.quiz.QuizAnswerResponse;
import com.mathmentor.aibackend.service.QuizAnswerService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/quiz-answers")
@RequiredArgsConstructor
public class QuizAnswerController {

    private final QuizAnswerService quizAnswerService;


    // =========================================================
    // GET ANSWER BY ID
    // =========================================================
    //
    // GET /api/quiz-answers/{answerId}
    //
    // =========================================================

    @GetMapping("/{answerId}")
    public ResponseEntity<QuizAnswerResponse> getAnswerById(
            @PathVariable Long answerId
    ) {

        QuizAnswerResponse response =
                quizAnswerService.getAnswerById(
                        answerId
                );

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET ALL ANSWERS
    // =========================================================
    //
    // GET /api/quiz-answers
    //
    // Teacher only
    //
    // =========================================================

    @GetMapping
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<QuizAnswerResponse>>
    getAllAnswers() {

        List<QuizAnswerResponse> answers =
                quizAnswerService.getAllAnswers();

        return ResponseEntity.ok(
                answers
        );
    }


    // =========================================================
    // GET ANSWERS BY ATTEMPT
    // =========================================================
    //
    // GET /api/quiz-answers/attempt/{attemptId}
    //
    // =========================================================

    @GetMapping("/attempt/{attemptId}")
    public ResponseEntity<List<QuizAnswerResponse>>
    getAnswersByAttempt(
            @PathVariable Long attemptId
    ) {

        List<QuizAnswerResponse> answers =
                quizAnswerService.getAnswersByAttempt(
                        attemptId
                );

        return ResponseEntity.ok(
                answers
        );
    }


    // =========================================================
    // GET ANSWERS BY QUESTION
    // =========================================================
    //
    // GET /api/quiz-answers/question/{questionId}
    //
    // Teacher only
    //
    // =========================================================

    @GetMapping("/question/{questionId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<QuizAnswerResponse>>
    getAnswersByQuestion(
            @PathVariable Long questionId
    ) {

        List<QuizAnswerResponse> answers =
                quizAnswerService.getAnswersByQuestion(
                        questionId
                );

        return ResponseEntity.ok(
                answers
        );
    }


    // =========================================================
    // DELETE ANSWER
    // =========================================================
    //
    // DELETE /api/quiz-answers/{answerId}
    //
    // Teacher only
    //
    // =========================================================

    @DeleteMapping("/{answerId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String> deleteAnswer(
            @PathVariable Long answerId
    ) {

        quizAnswerService.deleteAnswer(
                answerId
        );

        return ResponseEntity.ok(
                "Quiz answer deleted successfully."
        );
    }
}