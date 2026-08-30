package com.mathmentor.aibackend.dto.progress;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProgressResponse {

    private Long id;
    private Long userId;
    private Long topicId;
    private Long subtopicId;
    private Double progressPercentage;
}