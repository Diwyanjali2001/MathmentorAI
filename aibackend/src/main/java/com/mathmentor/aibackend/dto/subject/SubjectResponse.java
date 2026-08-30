package com.mathmentor.aibackend.dto.subject;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SubjectResponse {

    private Long id;
    private String name;
    private Long gradeId;
    private String gradeName;
}
