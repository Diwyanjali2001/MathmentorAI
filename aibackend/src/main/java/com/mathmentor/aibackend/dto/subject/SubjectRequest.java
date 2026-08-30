package com.mathmentor.aibackend.dto.subject;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SubjectRequest {

    private String name;
    private Long gradeId;
}
