package com.mathmentor.aibackend.dto.quiz;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuizAnswerRequest {

    private Long attemptId;

    private Long questionId;

    private String selectedAnswer;
}