package com.mathmentor.aibackend.dto.topic;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TopicRequest {

    private String name;
    private Long subjectId;
}
