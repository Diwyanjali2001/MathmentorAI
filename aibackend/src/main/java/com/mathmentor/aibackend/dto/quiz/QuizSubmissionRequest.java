package com.mathmentor.aibackend.dto.quiz;

import com.mathmentor.aibackend.enums.QuizType;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuizSubmissionRequest {

    private Long quizId;

    private QuizType quizType;

    private List<AnswerRequest> answers;


    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AnswerRequest {

        private Long questionId;

        private String selectedAnswer;
    }
}