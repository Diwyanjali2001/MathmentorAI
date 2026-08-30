package com.mathmentor.aibackend.dto.recommendation;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecommendedLessonResponse {

    private Long lessonId;
    private String title;
    private String description;
    private Long topicId;
    private Long subtopicId;
    private String reason;
}