package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.quiz.MixedQuizResponse;
import com.mathmentor.aibackend.dto.quiz.QuestionResponse;
import com.mathmentor.aibackend.service.MixedQuizService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mixed-quizzes")
@RequiredArgsConstructor
public class MixedQuizController {

    private final MixedQuizService mixedQuizService;


    // =========================================================
    // GENERATE MIXED QUIZ
    // =========================================================
    //
    // GET /api/mixed-quizzes/generate?questionCount=10
    //
    // Student only
    //
    // The mixed quiz is generated dynamically and is NOT
    // permanently saved as a Quiz entity.
    //
    // =========================================================

    @GetMapping("/generate")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<MixedQuizResponse> generateMixedQuiz(
            @RequestParam Integer questionCount
    ) {

        MixedQuizResponse response =
                mixedQuizService.generateMixedQuiz(
                        questionCount
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GENERATE DEFAULT MIXED QUIZ
    // =========================================================
    //
    // GET /api/mixed-quizzes/default
    //
    // Returns the default 10-question mixed quiz.
    //
    // =========================================================

    @GetMapping("/default")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<MixedQuizResponse>
    generateDefaultMixedQuiz() {

        MixedQuizResponse response =
                mixedQuizService
                        .generateDefaultMixedQuiz();

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GET RANDOM QUESTIONS
    // =========================================================
    //
    // GET /api/mixed-quizzes/random-questions?questionCount=5
    //
    // Student only
    //
    // =========================================================

    @GetMapping("/random-questions")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<QuestionResponse>>
    getRandomQuestions(
            @RequestParam Integer questionCount
    ) {

        List<QuestionResponse> questions =
                mixedQuizService.getRandomQuestions(
                        questionCount
                );

        return ResponseEntity.ok(
                questions
        );
    }
}