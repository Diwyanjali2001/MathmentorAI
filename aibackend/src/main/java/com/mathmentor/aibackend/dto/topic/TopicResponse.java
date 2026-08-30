package com.mathmentor.aibackend.dto.topic;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TopicResponse {

    private Long id;
    private String name;
    private Long subjectId;
    private String subjectName;
}
