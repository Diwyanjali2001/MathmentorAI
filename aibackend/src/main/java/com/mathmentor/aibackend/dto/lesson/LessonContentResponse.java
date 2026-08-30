package com.mathmentor.aibackend.dto.lesson;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LessonContentResponse {

    private Long id;
    private Long lessonId;
    private String content;
    private String contentType;
    private Integer displayOrder;
}
