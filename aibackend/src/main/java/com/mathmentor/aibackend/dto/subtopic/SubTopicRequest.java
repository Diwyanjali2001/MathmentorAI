package com.mathmentor.aibackend.dto.subtopic;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SubTopicRequest {

    private String name;
    private Long topicId;
}