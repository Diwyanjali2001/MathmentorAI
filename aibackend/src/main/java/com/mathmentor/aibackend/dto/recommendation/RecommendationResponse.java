package com.mathmentor.aibackend.dto.recommendation;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecommendationResponse {

    private Long id;

    private Long userId;

    private Long topicId;

    private String topicName;

    private Long subtopicId;

    private String subtopicName;

    private String recommendationText;

    private String type;

    private boolean completed;
}
