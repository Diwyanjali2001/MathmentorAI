package com.mathmentor.aibackend.dto.quiz;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AIQuizResponse {

    private Integer grade;

    private String language;

    private Integer questionCount;

    private List<AIQuizQuestionResponse> questions;

    private String quizType;

    private String title;
}