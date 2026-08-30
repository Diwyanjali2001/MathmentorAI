package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.ai.AIQuestionRequest;
import com.mathmentor.aibackend.dto.ai.AIResponse;
import com.mathmentor.aibackend.dto.ai.AIWrongAnswerRequest;
import com.mathmentor.aibackend.dto.ai.ChatHistoryResponse;
import com.mathmentor.aibackend.dto.ai.StepExplanationResponse;

import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.service.AIService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ai-tutor")
@RequiredArgsConstructor
public class AITutorController {

    private final AIService aiService;

    private final UserRepository userRepository;


    // =========================================================
    // ASK AI TUTOR
    // =========================================================

    @PostMapping("/ask")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<AIResponse> answerQuestion(
            @RequestBody AIQuestionRequest request
    ) {

        request.setUserId(
                getAuthenticatedUserId()
        );

        AIResponse response =
                aiService.answerQuestion(
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // EXPLAIN WRONG ANSWER
    // =========================================================

    @PostMapping("/wrong-answer")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<AIResponse> explainWrongAnswer(
            @RequestBody AIWrongAnswerRequest request
    ) {

        request.setUserId(
                getAuthenticatedUserId()
        );

        AIResponse response =
                aiService.explainWrongAnswer(
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // STEP-BY-STEP EXPLANATION
    // =========================================================

    @PostMapping("/step-by-step")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<StepExplanationResponse>
    explainStepByStep(
            @RequestBody AIWrongAnswerRequest request
    ) {

        request.setUserId(
                getAuthenticatedUserId()
        );

        StepExplanationResponse response =
                aiService.explainStepByStep(
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GET MY CHAT HISTORY
    // =========================================================

    @GetMapping("/history")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<ChatHistoryResponse>>
    getMyChatHistory() {

        Long userId =
                getAuthenticatedUserId();

        List<ChatHistoryResponse> history =
                aiService.getUserChatHistory(
                        userId
                );

        return ResponseEntity.ok(
                history
        );
    }


    // =========================================================
    // GET CHAT HISTORY BY ID
    // =========================================================

    @GetMapping("/history/{historyId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ChatHistoryResponse>
    getChatHistoryById(
            @PathVariable Long historyId
    ) {

        ChatHistoryResponse response =
                aiService.getChatHistoryById(
                        historyId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DELETE CHAT HISTORY BY ID
    // =========================================================

    @DeleteMapping("/history/{historyId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<String>
    deleteChatHistory(
            @PathVariable Long historyId
    ) {

        aiService.deleteChatHistory(
                historyId
        );

        return ResponseEntity.ok(
                "Chat history deleted successfully."
        );
    }


    // =========================================================
    // DELETE MY CHAT HISTORY
    // =========================================================

    @DeleteMapping("/history")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<String>
    deleteMyChatHistory() {

        Long userId =
                getAuthenticatedUserId();

        aiService.deleteUserChatHistory(
                userId
        );

        return ResponseEntity.ok(
                "Your chat history deleted successfully."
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