package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.quiz.QuizRequest;
import com.mathmentor.aibackend.dto.quiz.QuizResponse;
import com.mathmentor.aibackend.enums.DifficultyLevel;
import com.mathmentor.aibackend.service.QuizService;
import com.mathmentor.aibackend.service.AIQuizService;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.mathmentor.aibackend.dto.quiz.AIQuizRequest;
import java.util.List;

@RestController
@RequestMapping("/api/quizzes")
@RequiredArgsConstructor
public class QuizController {

    private final QuizService quizService;
private final AIQuizService aiQuizService;

    // =========================================================
    // CREATE QUIZ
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

    @GetMapping
    public ResponseEntity<List<QuizResponse>> getAllQuizzes() {

        List<QuizResponse> quizzes =
                quizService.getAllQuizzes();

        return ResponseEntity.ok(quizzes);
    }


    // =========================================================
    // GET QUIZ BY ID
    // =========================================================

    @GetMapping("/{quizId}")
    public ResponseEntity<QuizResponse> getQuizById(
            @PathVariable Long quizId
    ) {

        QuizResponse response =
                quizService.getQuizById(quizId);

        return ResponseEntity.ok(response);
    }


    // =========================================================
    // GET QUIZZES BY SUBTOPIC
    // =========================================================

    @GetMapping("/subtopic/{subtopicId}")
    public ResponseEntity<List<QuizResponse>>
    getQuizzesBySubtopic(
            @PathVariable Long subtopicId
    ) {

        List<QuizResponse> quizzes =
                quizService.getQuizzesBySubtopic(subtopicId);

        return ResponseEntity.ok(quizzes);
    }
@PostMapping("/ai")
public ResponseEntity<?> generateAIQuiz(
        @RequestBody AIQuizRequest request
) {

    return ResponseEntity.ok(
            aiQuizService.generateAIQuiz(request)
    );
}
    // =========================================================
    // GET QUIZZES BY DIFFICULTY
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

    @GetMapping("/search")
    public ResponseEntity<List<QuizResponse>>
    searchQuizzes(
            @RequestParam(required = false) String keyword
    ) {

        List<QuizResponse> quizzes =
                quizService.searchQuizzes(keyword);

        return ResponseEntity.ok(quizzes);
    }


    // =========================================================
    // AI QUIZ
    // =========================================================
    //
    // POST /api/quizzes/ai
    //
    // Student/User can generate an AI quiz
    //
    // Request:
    //
    // {
    //     "grade": 10,
    //     "subject": "algebra",
    //     "language": "en"
    // }
    //
    // =========================================================

//     @PostMapping("/ai")
//     public ResponseEntity<?> generateAIQuiz(
//             @RequestBody java.util.Map<String, Object> request
//     ) {

//         return ResponseEntity.ok(
//                 quizService.generateAIQuiz(request)
//         );
//     }


    // =========================================================
    // UPDATE QUIZ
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

    @DeleteMapping("/{quizId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String> deleteQuiz(
            @PathVariable Long quizId
    ) {

        quizService.deleteQuiz(quizId);

        return ResponseEntity.ok(
                "Quiz deleted successfully."
        );
    }


    // =========================================================
    // CHECK QUIZ EXISTS
    // =========================================================

    @GetMapping("/{quizId}/exists")
    public ResponseEntity<Boolean> quizExists(
            @PathVariable Long quizId
    ) {

        boolean exists =
                quizService.quizExists(quizId);

        return ResponseEntity.ok(exists);
    }
}