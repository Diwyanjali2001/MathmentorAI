package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.progress.ProgressResponse;
import com.mathmentor.aibackend.dto.progress.ProgressSummaryResponse;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.service.ProgressService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class ProgressController {

    private final ProgressService progressService;

    private final UserRepository userRepository;


    // =========================================================
    // GET CURRENT USER OVERALL PROGRESS
    // =========================================================
    //
    // GET /api/progress
    //
    // =========================================================

    @GetMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ProgressResponse> getUserProgress() {

        Long userId =
                getAuthenticatedUserId();

        ProgressResponse response =
                progressService.getUserProgress(
                        userId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // CALCULATE AND SAVE CURRENT USER PROGRESS
    // =========================================================
    //
    // POST /api/progress/calculate
    //
    // =========================================================

    @PostMapping("/calculate")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ProgressResponse>
    calculateProgress() {

        Long userId =
                getAuthenticatedUserId();

        ProgressResponse response =
                progressService.calculateProgress(
                        userId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GET CURRENT USER PROGRESS SUMMARY
    // =========================================================
    //
    // GET /api/progress/summary
    //
    // =========================================================

    @GetMapping("/summary")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ProgressSummaryResponse>
    getProgressSummary() {

        Long userId =
                getAuthenticatedUserId();

        ProgressSummaryResponse response =
                progressService.getProgressSummary(
                        userId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GET PROGRESS FOR A TOPIC
    // =========================================================
    //
    // GET /api/progress/topic/{topicId}
    //
    // =========================================================

    @GetMapping("/topic/{topicId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ProgressResponse>
    getTopicProgress(
            @PathVariable Long topicId
    ) {

        Long userId =
                getAuthenticatedUserId();

        ProgressResponse response =
                progressService.getTopicProgress(
                        userId,
                        topicId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GET PROGRESS FOR A SUBTOPIC
    // =========================================================
    //
    // GET /api/progress/subtopic/{subtopicId}
    //
    // =========================================================

    @GetMapping("/subtopic/{subtopicId}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ProgressResponse>
    getSubtopicProgress(
            @PathVariable Long subtopicId
    ) {

        Long userId =
                getAuthenticatedUserId();

        ProgressResponse response =
                progressService.getSubtopicProgress(
                        userId,
                        subtopicId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // RESET CURRENT USER PROGRESS
    // =========================================================
    //
    // DELETE /api/progress
    //
    // =========================================================

    @DeleteMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<String>
    resetProgress() {

        Long userId =
                getAuthenticatedUserId();

        progressService.resetProgress(
                userId
        );

        return ResponseEntity.ok(
                "Progress reset successfully."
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