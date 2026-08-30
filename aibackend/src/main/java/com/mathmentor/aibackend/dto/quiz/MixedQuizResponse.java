package com.mathmentor.aibackend.dto.quiz;

import com.mathmentor.aibackend.enums.QuizType;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MixedQuizResponse {

    private Long quizId;

    private String title;

    private QuizType quizType;

    private List<QuestionResponse> questions;
}