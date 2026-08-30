package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.topic.TopicRequest;
import com.mathmentor.aibackend.dto.topic.TopicResponse;
import com.mathmentor.aibackend.service.TopicService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/topics")
@RequiredArgsConstructor
public class TopicController {

    private final TopicService topicService;


    // =========================================================
    // CREATE TOPIC
    // =========================================================
    //
    // POST /api/topics
    //
    // Example body:
    //
    // {
    //     "name": "Algebra",
    //     "subjectId": 1
    // }
    //
    // =========================================================

    @PostMapping
    public ResponseEntity<TopicResponse> createTopic(
            @RequestBody TopicRequest request
    ) {

        TopicResponse response =
                topicService.createTopic(
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GET ALL TOPICS
    // =========================================================
    //
    // GET /api/topics
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<TopicResponse>> getAllTopics() {

        List<TopicResponse> topics =
                topicService.getAllTopics();

        return ResponseEntity.ok(
                topics
        );
    }


    // =========================================================
    // GET TOPIC BY ID
    // =========================================================
    //
    // GET /api/topics/{topicId}
    //
    // =========================================================

    @GetMapping("/{topicId}")
    public ResponseEntity<TopicResponse> getTopicById(
            @PathVariable Long topicId
    ) {

        TopicResponse response =
                topicService.getTopicById(
                        topicId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GET TOPICS BY SUBJECT
    // =========================================================
    //
    // GET /api/topics/subject/{subjectId}
    //
    // =========================================================

    @GetMapping("/subject/{subjectId}")
    public ResponseEntity<List<TopicResponse>>
    getTopicsBySubject(
            @PathVariable Long subjectId
    ) {

        List<TopicResponse> topics =
                topicService.getTopicsBySubject(
                        subjectId
                );

        return ResponseEntity.ok(
                topics
        );
    }


    // =========================================================
    // UPDATE TOPIC
    // =========================================================
    //
    // PUT /api/topics/{topicId}
    //
    // Example body:
    //
    // {
    //     "name": "Algebra",
    //     "subjectId": 1
    // }
    //
    // =========================================================

    @PutMapping("/{topicId}")
    public ResponseEntity<TopicResponse> updateTopic(
            @PathVariable Long topicId,
            @RequestBody TopicRequest request
    ) {

        TopicResponse response =
                topicService.updateTopic(
                        topicId,
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DELETE TOPIC
    // =========================================================
    //
    // DELETE /api/topics/{topicId}
    //
    // =========================================================

    @DeleteMapping("/{topicId}")
    public ResponseEntity<String> deleteTopic(
            @PathVariable Long topicId
    ) {

        topicService.deleteTopic(
                topicId
        );

        return ResponseEntity.ok(
                "Topic deleted successfully."
        );
    }


    // =========================================================
    // CHECK TOPIC EXISTS
    // =========================================================
    //
    // GET /api/topics/{topicId}/exists
    //
    // =========================================================

    @GetMapping("/{topicId}/exists")
    public ResponseEntity<Boolean> topicExists(
            @PathVariable Long topicId
    ) {

        boolean exists =
                topicService.topicExists(
                        topicId
                );

        return ResponseEntity.ok(
                exists
        );
    }
}