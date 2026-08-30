package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.subtopic.SubTopicRequest;
import com.mathmentor.aibackend.dto.subtopic.SubTopicResponse;
import com.mathmentor.aibackend.service.SubTopicService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subtopics")
@RequiredArgsConstructor
public class SubTopicController {

    private final SubTopicService subTopicService;


    // =========================================================
    // CREATE SUBTOPIC
    // =========================================================
    //
    // POST /api/subtopics
    //
    // Example:
    //
    // {
    //     "name": "Linear Equations",
    //     "topicId": 1
    // }
    //
    // =========================================================

    @PostMapping
    public ResponseEntity<SubTopicResponse> createSubTopic(
            @RequestBody SubTopicRequest request
    ) {

        SubTopicResponse response =
                subTopicService.createSubTopic(
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GET ALL SUBTOPICS
    // =========================================================
    //
    // GET /api/subtopics
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<SubTopicResponse>>
    getAllSubTopics() {

        List<SubTopicResponse> subTopics =
                subTopicService.getAllSubTopics();

        return ResponseEntity.ok(
                subTopics
        );
    }


    // =========================================================
    // GET SUBTOPIC BY ID
    // =========================================================
    //
    // GET /api/subtopics/{subTopicId}
    //
    // =========================================================

    @GetMapping("/{subTopicId}")
    public ResponseEntity<SubTopicResponse>
    getSubTopicById(
            @PathVariable Long subTopicId
    ) {

        SubTopicResponse response =
                subTopicService.getSubTopicById(
                        subTopicId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GET SUBTOPICS BY TOPIC
    // =========================================================
    //
    // GET /api/subtopics/topic/{topicId}
    //
    // =========================================================

    @GetMapping("/topic/{topicId}")
    public ResponseEntity<List<SubTopicResponse>>
    getSubTopicsByTopic(
            @PathVariable Long topicId
    ) {

        List<SubTopicResponse> subTopics =
                subTopicService.getSubTopicsByTopic(
                        topicId
                );

        return ResponseEntity.ok(
                subTopics
        );
    }


    // =========================================================
    // UPDATE SUBTOPIC
    // =========================================================
    //
    // PUT /api/subtopics/{subTopicId}
    //
    // Example:
    //
    // {
    //     "name": "Linear Equations",
    //     "topicId": 1
    // }
    //
    // =========================================================

    @PutMapping("/{subTopicId}")
    public ResponseEntity<SubTopicResponse>
    updateSubTopic(
            @PathVariable Long subTopicId,
            @RequestBody SubTopicRequest request
    ) {

        SubTopicResponse response =
                subTopicService.updateSubTopic(
                        subTopicId,
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DELETE SUBTOPIC
    // =========================================================
    //
    // DELETE /api/subtopics/{subTopicId}
    //
    // =========================================================

    @DeleteMapping("/{subTopicId}")
    public ResponseEntity<String> deleteSubTopic(
            @PathVariable Long subTopicId
    ) {

        subTopicService.deleteSubTopic(
                subTopicId
        );

        return ResponseEntity.ok(
                "Subtopic deleted successfully."
        );
    }


    // =========================================================
    // CHECK SUBTOPIC EXISTS
    // =========================================================
    //
    // GET /api/subtopics/{subTopicId}/exists
    //
    // =========================================================

    @GetMapping("/{subTopicId}/exists")
    public ResponseEntity<Boolean> subTopicExists(
            @PathVariable Long subTopicId
    ) {

        boolean exists =
                subTopicService.subTopicExists(
                        subTopicId
                );

        return ResponseEntity.ok(
                exists
        );
    }
}
