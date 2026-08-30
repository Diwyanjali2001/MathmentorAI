package com.mathmentor.aibackend.dto.lesson;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LessonResponse {

    private Long id;
    private String title;
    private String description;
    private Long subtopicId;
    private String subtopicName;
}