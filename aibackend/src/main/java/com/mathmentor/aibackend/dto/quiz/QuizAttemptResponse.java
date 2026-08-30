package com.mathmentor.aibackend.dto.quiz;

import com.mathmentor.aibackend.enums.QuizType;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuizAttemptResponse {

    private Long id;

    private Long quizId;

    private Long userId;

    private QuizType quizType;

    private Double score;

    private String performanceLevel;

    private LocalDateTime attemptedAt;
}