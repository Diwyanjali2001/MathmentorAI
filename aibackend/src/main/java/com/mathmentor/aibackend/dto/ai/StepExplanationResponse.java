package com.mathmentor.aibackend.dto.ai;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StepExplanationResponse {

    private String question;

    private String correctAnswer;

    private List<String> steps;

    private String explanation;
}