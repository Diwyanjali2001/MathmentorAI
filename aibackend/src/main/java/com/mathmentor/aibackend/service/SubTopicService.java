package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.subtopic.SubTopicRequest;
import com.mathmentor.aibackend.dto.subtopic.SubTopicResponse;
import com.mathmentor.aibackend.entity.Subtopic;
import com.mathmentor.aibackend.entity.Topic;
import com.mathmentor.aibackend.repository.SubTopicRepository;
import com.mathmentor.aibackend.repository.TopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubTopicService {

    private final SubTopicRepository subTopicRepository;
    private final TopicRepository topicRepository;


    // =========================================================
    // CREATE SUBTOPIC
    // =========================================================

    public SubTopicResponse createSubTopic(SubTopicRequest request) {

        Topic topic = topicRepository
                .findById(request.getTopicId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Topic not found with id: "
                                        + request.getTopicId()
                        )
                );

        Subtopic subtopic = new Subtopic();

        subtopic.setName(request.getName());
        subtopic.setTopic(topic);

        Subtopic savedSubtopic =
                subTopicRepository.save(subtopic);

        return mapToResponse(savedSubtopic);
    }


    // =========================================================
    // GET SUBTOPIC BY ID
    // =========================================================

    public SubTopicResponse getSubTopicById(Long subTopicId) {

        Subtopic subtopic = subTopicRepository
                .findById(subTopicId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subtopic not found with id: "
                                        + subTopicId
                        )
                );

        return mapToResponse(subtopic);
    }


    // =========================================================
    // GET ALL SUBTOPICS
    // =========================================================

    public List<SubTopicResponse> getAllSubTopics() {

        return subTopicRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET SUBTOPICS BY TOPIC
    // =========================================================

    public List<SubTopicResponse> getSubTopicsByTopic(
            Long topicId
    ) {

        Topic topic = topicRepository
                .findById(topicId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Topic not found with id: "
                                        + topicId
                        )
                );

        return topic.getSubTopics()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // UPDATE SUBTOPIC
    // =========================================================

    public SubTopicResponse updateSubTopic(
            Long subTopicId,
            SubTopicRequest request
    ) {

        Subtopic subtopic = subTopicRepository
                .findById(subTopicId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subtopic not found with id: "
                                        + subTopicId
                        )
                );

        Topic topic = topicRepository
                .findById(request.getTopicId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Topic not found with id: "
                                        + request.getTopicId()
                        )
                );

        subtopic.setName(request.getName());
        subtopic.setTopic(topic);

        Subtopic updatedSubtopic =
                subTopicRepository.save(subtopic);

        return mapToResponse(updatedSubtopic);
    }


    // =========================================================
    // DELETE SUBTOPIC
    // =========================================================

    public void deleteSubTopic(Long subTopicId) {

        Subtopic subtopic = subTopicRepository
                .findById(subTopicId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subtopic not found with id: "
                                        + subTopicId
                        )
                );

        subTopicRepository.delete(subtopic);
    }


    // =========================================================
    // CHECK SUBTOPIC EXISTS
    // =========================================================

    public boolean subTopicExists(Long subTopicId) {

        return subTopicRepository.existsById(subTopicId);
    }


    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private SubTopicResponse mapToResponse(
            Subtopic subtopic
    ) {

        Topic topic = subtopic.getTopic();

        return new SubTopicResponse(
                subtopic.getId(),
                subtopic.getName(),
                topic.getId(),
                topic.getName()
        );
    }
}