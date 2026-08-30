package com.mathmentor.aibackend.dto.lesson;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LessonRequest {

    private String title;
    private String description;
    private Long subtopicId;
}