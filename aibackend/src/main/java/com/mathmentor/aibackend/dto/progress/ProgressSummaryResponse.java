package com.mathmentor.aibackend.dto.progress;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProgressSummaryResponse {

    private Long userId;

    private Integer completedLessons;

    private Integer totalLessons;

    private Integer completedQuizzes;

    private Integer totalQuizzes;

    private Double averageScore;

    private Double overallProgress;
}