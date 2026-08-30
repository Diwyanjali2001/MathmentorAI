package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.quiz.QuestionRequest;
import com.mathmentor.aibackend.dto.quiz.QuestionResponse;
import com.mathmentor.aibackend.dto.quiz.StudentQuestionResponse;
import com.mathmentor.aibackend.service.QuestionService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;

    // =========================================================
    // CREATE QUESTION
    // TEACHER ONLY
    // =========================================================

    @PostMapping
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<QuestionResponse> createQuestion(
            @RequestBody QuestionRequest request
    ) {

        QuestionResponse response =
                questionService.createQuestion(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // =========================================================
    // GET ALL QUESTIONS
    // TEACHER ONLY
    // =========================================================

    @GetMapping
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<QuestionResponse>> getAllQuestions() {

        List<QuestionResponse> questions =
                questionService.getAllQuestions();

        return ResponseEntity.ok(questions);
    }

    // =========================================================
    // GET QUESTION BY ID
    // STUDENT SAFE
    // =========================================================

    @GetMapping("/{questionId}")
    public ResponseEntity<StudentQuestionResponse> getQuestionById(
            @PathVariable Long questionId
    ) {

        StudentQuestionResponse response =
                questionService.getStudentQuestionById(questionId);

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // GET QUESTIONS BY QUIZ
    // STUDENT SAFE
    // =========================================================

    @GetMapping("/quiz/{quizId}")
    public ResponseEntity<List<StudentQuestionResponse>> getQuestionsByQuiz(
            @PathVariable Long quizId
    ) {

        List<StudentQuestionResponse> questions =
                questionService.getStudentQuestionsByQuiz(quizId);

        return ResponseEntity.ok(questions);
    }

    // =========================================================
    // GET QUESTIONS BY QUIZ
    // TEACHER
    // =========================================================

    @GetMapping("/teacher/quiz/{quizId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<QuestionResponse>> getTeacherQuestionsByQuiz(
            @PathVariable Long quizId
    ) {

        List<QuestionResponse> questions =
                questionService.getTeacherQuestionsByQuiz(quizId);

        return ResponseEntity.ok(questions);
    }

    // =========================================================
    // UPDATE QUESTION
    // TEACHER ONLY
    // =========================================================

    @PutMapping("/{questionId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<QuestionResponse> updateQuestion(
            @PathVariable Long questionId,
            @RequestBody QuestionRequest request
    ) {

        QuestionResponse response =
                questionService.updateQuestion(
                        questionId,
                        request
                );

        return ResponseEntity.ok(response);
    }

    // =========================================================
    // DELETE QUESTION
    // TEACHER ONLY
    // =========================================================

    @DeleteMapping("/{questionId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String> deleteQuestion(
            @PathVariable Long questionId
    ) {

        questionService.deleteQuestion(questionId);

        return ResponseEntity.ok(
                "Question deleted successfully."
        );
    }

    // =========================================================
    // CHECK QUESTION EXISTS
    // AUTHENTICATED USER
    // =========================================================

    @GetMapping("/{questionId}/exists")
    public ResponseEntity<Boolean> questionExists(
            @PathVariable Long questionId
    ) {

        boolean exists =
                questionService.questionExists(questionId);

        return ResponseEntity.ok(exists);
    }
}