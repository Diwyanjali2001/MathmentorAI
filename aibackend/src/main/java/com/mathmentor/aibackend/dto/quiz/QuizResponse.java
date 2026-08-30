package com.mathmentor.aibackend.dto.quiz;

import com.mathmentor.aibackend.enums.DifficultyLevel;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuizResponse {

    private Long id;

    private String title;

    private String description;

    private Long subtopicId;

    private String subtopicName;

    private DifficultyLevel difficultyLevel;
}