package com.mathmentor.aibackend.dto.quiz;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class AIQuizRequest {

    private Integer grade;

    private String subject;

    private String language;
}