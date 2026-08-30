package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.topic.TopicRequest;
import com.mathmentor.aibackend.dto.topic.TopicResponse;
import com.mathmentor.aibackend.entity.Subject;
import com.mathmentor.aibackend.entity.Topic;
import com.mathmentor.aibackend.repository.SubjectRepository;
import com.mathmentor.aibackend.repository.TopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TopicService {

    private final TopicRepository topicRepository;
    private final SubjectRepository subjectRepository;

    // =========================================================
    // CREATE TOPIC
    // =========================================================

    public TopicResponse createTopic(TopicRequest request) {

        Subject subject = subjectRepository
                .findById(request.getSubjectId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subject not found with id: "
                                        + request.getSubjectId()
                        )
                );

        Topic topic = new Topic();

        topic.setName(request.getName());
        topic.setSubject(subject);

        Topic savedTopic = topicRepository.save(topic);

        return mapToResponse(savedTopic);
    }

    // =========================================================
    // GET TOPIC BY ID
    // =========================================================

    public TopicResponse getTopicById(Long topicId) {

        Topic topic = topicRepository
                .findById(topicId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Topic not found with id: "
                                        + topicId
                        )
                );

        return mapToResponse(topic);
    }

    // =========================================================
    // GET ALL TOPICS
    // =========================================================

    public List<TopicResponse> getAllTopics() {

        return topicRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // =========================================================
    // GET TOPICS BY SUBJECT
    // =========================================================

    public List<TopicResponse> getTopicsBySubject(Long subjectId) {

        Subject subject = subjectRepository
                .findById(subjectId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subject not found with id: "
                                        + subjectId
                        )
                );

        return subject.getTopics()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // =========================================================
    // UPDATE TOPIC
    // =========================================================

    public TopicResponse updateTopic(
            Long topicId,
            TopicRequest request
    ) {

        Topic topic = topicRepository
                .findById(topicId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Topic not found with id: "
                                        + topicId
                        )
                );

        Subject subject = subjectRepository
                .findById(request.getSubjectId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subject not found with id: "
                                        + request.getSubjectId()
                        )
                );

        topic.setName(request.getName());
        topic.setSubject(subject);

        Topic updatedTopic = topicRepository.save(topic);

        return mapToResponse(updatedTopic);
    }

    // =========================================================
    // DELETE TOPIC
    // =========================================================

    public void deleteTopic(Long topicId) {

        Topic topic = topicRepository
                .findById(topicId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Topic not found with id: "
                                        + topicId
                        )
                );

        topicRepository.delete(topic);
    }

    // =========================================================
    // CHECK TOPIC EXISTS
    // =========================================================

    public boolean topicExists(Long topicId) {

        return topicRepository.existsById(topicId);
    }

    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private TopicResponse mapToResponse(Topic topic) {

        Subject subject = topic.getSubject();

        return new TopicResponse(
                topic.getId(),
                topic.getName(),
                subject.getId(),
                subject.getName()
        );
    }
}
