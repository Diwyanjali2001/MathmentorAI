package com.mathmentor.aibackend.dto.subtopic;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SubTopicResponse {

    private Long id;
    private String name;
    private Long topicId;
    private String topicName;
}
