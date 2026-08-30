package com.mathmentor.aibackend.dto.quiz;

import com.mathmentor.aibackend.enums.QuizType;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuizResultResponse {

    private Long quizId;

    private QuizType quizType;

    private Long userId;

    private Integer totalQuestions;

    private Integer correctAnswers;

    private Integer wrongAnswers;

    private Double score;

    private String performanceLevel;
}