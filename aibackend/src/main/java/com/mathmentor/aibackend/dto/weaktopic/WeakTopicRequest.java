package com.mathmentor.aibackend.dto.weaktopic;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WeakTopicRequest {

    private Long userId;
    private Long topicId;
    private Long subtopicId;
    private Double score;
    private String weaknessLevel;
}
