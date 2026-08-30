package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.weaktopic.WeakTopicRequest;
import com.mathmentor.aibackend.dto.weaktopic.WeakTopicResponse;

import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.UserRepository;

import com.mathmentor.aibackend.service.WeakTopicService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/weak-topics")
@RequiredArgsConstructor
public class WeakTopicController {

    private final WeakTopicService weakTopicService;

    private final UserRepository userRepository;


    // =========================================================
    // CREATE WEAK TOPIC MANUALLY
    // =========================================================
    //
    // POST /api/weak-topics
    //
    // Teacher/Admin only
    //
    // =========================================================

    @PostMapping
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<WeakTopicResponse> createWeakTopic(
            @RequestBody WeakTopicRequest request
    ) {

        WeakTopicResponse response =
                weakTopicService.createWeakTopic(
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GET ALL WEAK TOPICS
    // =========================================================
    //
    // GET /api/weak-topics
    //
    // Teacher/Admin
    //
    // Used for monitoring student weaknesses.
    //
    // =========================================================

    @GetMapping
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<WeakTopicResponse>>
    getAllWeakTopics() {

        return ResponseEntity.ok(
                weakTopicService.getAllWeakTopics()
        );
    }


    // =========================================================
    // GET CURRENT STUDENT WEAK TOPICS
    // =========================================================
    //
    // GET /api/weak-topics/my
    //
    // =========================================================

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<WeakTopicResponse>>
    getMyWeakTopics() {

        Long userId =
                getAuthenticatedUserId();

        return ResponseEntity.ok(
                weakTopicService.getWeakTopicsByUser(
                        userId
                )
        );
    }


    // =========================================================
    // GET WEAK TOPICS BY USER
    // =========================================================
    //
    // GET /api/weak-topics/user/{userId}
    //
    // Teacher/Admin only.
    //
    // =========================================================

    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<WeakTopicResponse>>
    getWeakTopicsByUser(
            @PathVariable Long userId
    ) {

        return ResponseEntity.ok(
                weakTopicService.getWeakTopicsByUser(
                        userId
                )
        );
    }


    // =========================================================
    // GET WEAK TOPIC BY ID
    // =========================================================
    //
    // GET /api/weak-topics/{weakTopicId}
    //
    // =========================================================

    @GetMapping("/{weakTopicId}")
    public ResponseEntity<WeakTopicResponse>
    getWeakTopicById(
            @PathVariable Long weakTopicId
    ) {

        return ResponseEntity.ok(
                weakTopicService.getWeakTopicById(
                        weakTopicId
                )
        );
    }


    // =========================================================
    // GET WEAK TOPICS BY TOPIC
    // =========================================================
    //
    // GET /api/weak-topics/topic/{topicId}
    //
    // Teacher/Admin
    //
    // =========================================================

    @GetMapping("/topic/{topicId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<WeakTopicResponse>>
    getWeakTopicsByTopic(
            @PathVariable Long topicId
    ) {

        return ResponseEntity.ok(
                weakTopicService.getWeakTopicsByTopic(
                        topicId
                )
        );
    }


    // =========================================================
    // GET WEAK TOPICS BY SUBTOPIC
    // =========================================================
    //
    // GET /api/weak-topics/subtopic/{subtopicId}
    //
    // Teacher/Admin
    //
    // =========================================================

    @GetMapping("/subtopic/{subtopicId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<List<WeakTopicResponse>>
    getWeakTopicsBySubtopic(
            @PathVariable Long subtopicId
    ) {

        return ResponseEntity.ok(
                weakTopicService.getWeakTopicsBySubtopic(
                        subtopicId
                )
        );
    }


    // =========================================================
    // UPDATE WEAK TOPIC MANUALLY
    // =========================================================
    //
    // PUT /api/weak-topics/{weakTopicId}
    //
    // Teacher/Admin only.
    //
    // =========================================================

    @PutMapping("/{weakTopicId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<WeakTopicResponse>
    updateWeakTopic(
            @PathVariable Long weakTopicId,
            @RequestBody WeakTopicRequest request
    ) {

        WeakTopicResponse response =
                weakTopicService.updateWeakTopic(
                        weakTopicId,
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DELETE WEAK TOPIC
    // =========================================================
    //
    // DELETE /api/weak-topics/{weakTopicId}
    //
    // Teacher/Admin only.
    //
    // =========================================================

    @DeleteMapping("/{weakTopicId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String>
    deleteWeakTopic(
            @PathVariable Long weakTopicId
    ) {

        weakTopicService.deleteWeakTopic(
                weakTopicId
        );

        return ResponseEntity.ok(
                "Weak topic deleted successfully."
        );
    }


    // =========================================================
    // DELETE CURRENT USER WEAK TOPICS
    // =========================================================
    //
    // DELETE /api/weak-topics/my
    //
    // Student can clear their own weakness records.
    //
    // =========================================================

    @DeleteMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<String>
    deleteMyWeakTopics() {

        Long userId =
                getAuthenticatedUserId();

        weakTopicService.deleteWeakTopicsByUser(
                userId
        );

        return ResponseEntity.ok(
                "Your weak topics were deleted successfully."
        );
    }


    // =========================================================
    // DELETE WEAK TOPICS BY USER
    // =========================================================
    //
    // DELETE /api/weak-topics/user/{userId}
    //
    // Teacher/Admin only.
    //
    // =========================================================

    @DeleteMapping("/user/{userId}")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<String>
    deleteWeakTopicsByUser(
            @PathVariable Long userId
    ) {

        weakTopicService.deleteWeakTopicsByUser(
                userId
        );

        return ResponseEntity.ok(
                "User weak topics deleted successfully."
        );
    }


    // =========================================================
    // CHECK EXISTS
    // =========================================================
    //
    // GET /api/weak-topics/{weakTopicId}/exists
    //
    // =========================================================

    @GetMapping("/{weakTopicId}/exists")
    public ResponseEntity<Boolean> weakTopicExists(
            @PathVariable Long weakTopicId
    ) {

        return ResponseEntity.ok(
                weakTopicService.weakTopicExists(
                        weakTopicId
                )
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