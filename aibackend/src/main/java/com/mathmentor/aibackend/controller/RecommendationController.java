package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.recommendation.RecommendationResponse;
import com.mathmentor.aibackend.dto.recommendation.RecommendedLessonResponse;
import com.mathmentor.aibackend.enums.RecommendationType;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.service.RecommendationService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    private final UserRepository userRepository;


    // =========================================================
    // CREATE RECOMMENDATION
    // =========================================================
    //
    // POST /api/recommendations
    //
    // Teacher/Admin only
    //
    // Example:
    //
    // {
    //     "userId": 1,
    //     "topicId": 2,
    //     "subtopicId": 5,
    //     "recommendationText": "Review algebra basics.",
    //     "type": "WEAK_TOPIC"
    // }
    //
    // =========================================================

    @PostMapping
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<RecommendationResponse>
    createRecommendation(
            @RequestParam Long userId,
            @RequestParam Long topicId,
            @RequestParam(required = false) Long subtopicId,
            @RequestParam String recommendationText,
            @RequestParam RecommendationType type
    ) {

        RecommendationResponse response =
                recommendationService.createRecommendation(
                        userId,
                        topicId,
                        subtopicId,
                        recommendationText,
                        type
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GENERATE RECOMMENDATIONS FOR CURRENT USER
    // =========================================================
    //
    // POST /api/recommendations/generate
    //
    // Recommendations are generated automatically from
    // the student's weak topics.
    //
    // =========================================================

    @PostMapping("/generate")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<RecommendationResponse>>
    generateRecommendations() {

        Long userId =
                getAuthenticatedUserId();

        List<RecommendationResponse> recommendations =
                recommendationService
                        .generateRecommendationsForUser(
                                userId
                        );

        return ResponseEntity.ok(
                recommendations
        );
    }


    // =========================================================
    // GET CURRENT USER RECOMMENDATIONS
    // =========================================================
    //
    // GET /api/recommendations/my
    //
    // =========================================================

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<RecommendationResponse>>
    getMyRecommendations() {

        Long userId =
                getAuthenticatedUserId();

        return ResponseEntity.ok(
                recommendationService
                        .getRecommendationsByUser(
                                userId
                        )
        );
    }


    // =========================================================
    // GET ACTIVE RECOMMENDATIONS
    // =========================================================
    //
    // GET /api/recommendations/my/active
    //
    // =========================================================

    @GetMapping("/my/active")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<RecommendationResponse>>
    getMyActiveRecommendations() {

        Long userId =
                getAuthenticatedUserId();

        return ResponseEntity.ok(
                recommendationService
                        .getActiveRecommendations(
                                userId
                        )
        );
    }


    // =========================================================
    // GET RECOMMENDATIONS BY USER
    // =========================================================
    //
    // GET /api/recommendations/user/{userId}
    //
    // Teacher/Admin only
    //
    // =========================================================

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<RecommendationResponse>>
    getRecommendationsByUser(
            @PathVariable Long userId
    ) {

        return ResponseEntity.ok(
                recommendationService
                        .getRecommendationsByUser(
                                userId
                        )
        );
    }


    // =========================================================
    // GET RECOMMENDATION BY ID
    // =========================================================
    //
    // GET /api/recommendations/{recommendationId}
    //
    // =========================================================

    @GetMapping("/{recommendationId}")
    public ResponseEntity<RecommendationResponse>
    getRecommendationById(
            @PathVariable Long recommendationId
    ) {

        return ResponseEntity.ok(
                recommendationService
                        .getRecommendationById(
                                recommendationId
                        )
        );
    }


    // =========================================================
    // COMPLETE RECOMMENDATION
    // =========================================================
    //
    // PATCH /api/recommendations/{recommendationId}/complete
    //
    // =========================================================

    @PatchMapping("/{recommendationId}/complete")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<RecommendationResponse>
    completeRecommendation(
            @PathVariable Long recommendationId
    ) {

        return ResponseEntity.ok(
                recommendationService
                        .completeRecommendation(
                                recommendationId
                        )
        );
    }


    // =========================================================
    // REOPEN RECOMMENDATION
    // =========================================================
    //
    // PATCH /api/recommendations/{recommendationId}/reopen
    //
    // =========================================================

    @PatchMapping("/{recommendationId}/reopen")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<RecommendationResponse>
    reopenRecommendation(
            @PathVariable Long recommendationId
    ) {

        return ResponseEntity.ok(
                recommendationService
                        .reopenRecommendation(
                                recommendationId
                        )
        );
    }


    // =========================================================
    // DELETE RECOMMENDATION
    // =========================================================
    //
    // DELETE /api/recommendations/{recommendationId}
    //
    // Teacher/Admin only
    //
    // =========================================================

    @DeleteMapping("/{recommendationId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String>
    deleteRecommendation(
            @PathVariable Long recommendationId
    ) {

        recommendationService.deleteRecommendation(
                recommendationId
        );

        return ResponseEntity.ok(
                "Recommendation deleted successfully."
        );
    }


    // =========================================================
    // DELETE CURRENT USER RECOMMENDATIONS
    // =========================================================
    //
    // DELETE /api/recommendations/my
    //
    // =========================================================

    @DeleteMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<String>
    deleteMyRecommendations() {

        Long userId =
                getAuthenticatedUserId();

        recommendationService
                .deleteUserRecommendations(
                        userId
                );

        return ResponseEntity.ok(
                "Your recommendations were deleted successfully."
        );
    }


    // =========================================================
    // DELETE USER RECOMMENDATIONS
    // =========================================================
    //
    // DELETE /api/recommendations/user/{userId}
    //
    // Teacher/Admin only
    //
    // =========================================================

    @DeleteMapping("/user/{userId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String>
    deleteUserRecommendations(
            @PathVariable Long userId
    ) {

        recommendationService
                .deleteUserRecommendations(
                        userId
                );

        return ResponseEntity.ok(
                "User recommendations deleted successfully."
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