package com.mathmentor.aibackend.dto.ai;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AIWrongAnswerRequest {

    private Long userId;

    private Long questionId;

    private String question;

    private String selectedAnswer;

    private String correctAnswer;

    private String language;

    private Integer grade;
}