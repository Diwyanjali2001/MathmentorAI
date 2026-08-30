package com.mathmentor.aibackend.dto.quiz;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuizAnswerResponse {

    private Long id;

    private Long attemptId;

    private Long questionId;

    private String selectedAnswer;

    private boolean correct;
}