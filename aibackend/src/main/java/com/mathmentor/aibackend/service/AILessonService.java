package com.mathmentor.aibackend.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AILessonService {

    private final RestTemplate restTemplate;

    @Value("${ai.service.url:http://127.0.0.1:5000}")
    private String aiServiceUrl;

    // =========================================================
    // GET ALL LESSONS FROM PYTHON AI MODULE
    // =========================================================

    public String getLessons(
            Integer grade,
            String subject,
            String language
    ) {

        String url = aiServiceUrl
                + "/api/ai/lessons/"
                + "?grade=" + grade
                + "&subject=" + subject
                + "&language=" + language;

        HttpHeaders headers = new HttpHeaders();

        headers.setAccept(
                List.of(MediaType.APPLICATION_JSON)
        );

        HttpEntity<Void> entity =
                new HttpEntity<>(headers);

        ResponseEntity<String> response =
                restTemplate.exchange(
                        url,
                        HttpMethod.GET,
                        entity,
                        String.class
                );

        return response.getBody();
    }

    // =========================================================
    // GET SINGLE LESSON FROM PYTHON AI MODULE
    // =========================================================

    public String getLesson(
            String lessonId,
            Integer grade,
            String subject,
            String language
    ) {

        String url = aiServiceUrl
                + "/api/ai/lessons/"
                + lessonId
                + "?grade=" + grade
                + "&subject=" + subject
                + "&language=" + language;

        HttpHeaders headers = new HttpHeaders();

        headers.setAccept(
                List.of(MediaType.APPLICATION_JSON)
        );

        HttpEntity<Void> entity =
                new HttpEntity<>(headers);

        ResponseEntity<String> response =
                restTemplate.exchange(
                        url,
                        HttpMethod.GET,
                        entity,
                        String.class
                );

        return response.getBody();
    }
}