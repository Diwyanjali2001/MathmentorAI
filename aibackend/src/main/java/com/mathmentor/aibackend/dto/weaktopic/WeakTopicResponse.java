package com.mathmentor.aibackend.dto.weaktopic;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WeakTopicResponse {

    private Long id;
    private Long userId;
    private Long topicId;
    private String topicName;
    private Long subtopicId;
    private String subtopicName;
    private Double score;
    private String weaknessLevel;
}