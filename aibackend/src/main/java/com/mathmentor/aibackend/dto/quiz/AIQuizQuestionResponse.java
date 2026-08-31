package com.mathmentor.aibackend.dto.quiz;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AIQuizQuestionResponse {

    private String questionId;

    private String questionText;

    private String questionType;

    private String optionA;

    private String optionB;

    private String optionC;

    private String optionD;

    private String correctAnswer;

    private String explanation;

    private String difficulty;

    private Integer marks;

    private Integer grade;

    private String subject;

    private String subjectId;

    private String topic;

    private String topicId;

    private String lessonId;

    private String subtopicId;

    private String language;
}