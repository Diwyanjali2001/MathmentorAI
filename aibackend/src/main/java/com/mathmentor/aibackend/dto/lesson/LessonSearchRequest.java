package com.mathmentor.aibackend.dto.lesson;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LessonSearchRequest {

    private String keyword;
    private Long gradeId;
    private Long subjectId;
    private Long topicId;
    private Long subtopicId;
}
