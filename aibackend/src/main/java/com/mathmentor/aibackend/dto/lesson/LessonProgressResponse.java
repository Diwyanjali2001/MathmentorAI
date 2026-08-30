package com.mathmentor.aibackend.dto.lesson;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LessonProgressResponse {

    private Long id;
    private Long lessonId;
    private Long userId;
    private boolean completed;
    private Double progressPercentage;
}
