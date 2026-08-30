package com.mathmentor.aibackend.dto.quiz;

import com.mathmentor.aibackend.enums.DifficultyLevel;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuizRequest {

    private String title;

    private String description;

    private Long subtopicId;

    private DifficultyLevel difficultyLevel;

}