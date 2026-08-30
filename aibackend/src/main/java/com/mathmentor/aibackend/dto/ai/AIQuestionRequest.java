package com.mathmentor.aibackend.dto.ai;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AIQuestionRequest {

    private Long userId;

    private String question;

    private String language;

    private Integer grade;

    private String topic;

    private String subtopic;

    private Long topicId;

    private Long subtopicId;

    private Long lessonId;

    private Long questionId;

    private String lessonContent;
}