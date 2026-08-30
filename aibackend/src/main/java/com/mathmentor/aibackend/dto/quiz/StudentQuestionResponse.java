package com.mathmentor.aibackend.dto.quiz;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StudentQuestionResponse {

    private Long id;

    private Long quizId;

    private String questionText;

    private String optionA;

    private String optionB;

    private String optionC;

    private String optionD;

    private Integer marks;
}