package com.mathmentor.aibackend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mathmentor.aibackend.dto.quiz.AIQuizRequest;
import com.mathmentor.aibackend.dto.quiz.AIQuizResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
@RequiredArgsConstructor
public class AIQuizService {

    private final ObjectMapper objectMapper;

    private final RestTemplate restTemplate = new RestTemplate();

    private static final String AI_URL =
            "http://localhost:5000/api/ai/mixed-quiz/generate";

    public AIQuizResponse generateAIQuiz(
            AIQuizRequest request
    ) {

        if (request == null) {
            throw new RuntimeException(
                    "AI quiz request is required"
            );
        }

        if (request.getGrade() == null) {
            throw new RuntimeException(
                    "Grade is required"
            );
        }

        if (request.getSubject() == null ||
                request.getSubject().isBlank()) {

            throw new RuntimeException(
                    "Subject is required"
            );
        }

        if (request.getLanguage() == null ||
                request.getLanguage().isBlank()) {

            request.setLanguage("en");
        }

        HttpHeaders headers = new HttpHeaders();

        headers.setContentType(
                MediaType.APPLICATION_JSON
        );

        HttpEntity<AIQuizRequest> entity =
                new HttpEntity<>(
                        request,
                        headers
                );

        ResponseEntity<String> response =
                restTemplate.exchange(
                        AI_URL,
                        HttpMethod.POST,
                        entity,
                        String.class
                );

        if (!response.getStatusCode().is2xxSuccessful()) {
            throw new RuntimeException(
                    "AI quiz service failed. Status: "
                            + response.getStatusCode()
            );
        }

        try {

            JsonNode root =
                    objectMapper.readTree(
                            response.getBody()
                    );

            return objectMapper.treeToValue(
                    root,
                    AIQuizResponse.class
            );

        } catch (Exception e) {

            throw new RuntimeException(
                    "Failed to parse AI quiz response: "
                            + e.getMessage(),
                    e
            );
        }
    }
}