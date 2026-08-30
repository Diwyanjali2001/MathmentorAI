package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.quiz.MixedQuizResponse;
import com.mathmentor.aibackend.dto.quiz.QuestionResponse;
import com.mathmentor.aibackend.entity.Question;
import com.mathmentor.aibackend.enums.QuizType;
import com.mathmentor.aibackend.repository.QuestionRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MixedQuizService {

    private final QuestionRepository questionRepository;


    // =========================================================
    // GENERATE MIXED QUIZ
    // =========================================================

    public MixedQuizResponse generateMixedQuiz(
            Integer questionCount
    ) {

        // -----------------------------------------------------
        // Validate count
        // -----------------------------------------------------

        if (questionCount == null ||
                questionCount <= 0) {

            throw new RuntimeException(
                    "Question count must be greater than 0"
            );
        }


        // -----------------------------------------------------
        // Get all questions
        // -----------------------------------------------------

        List<Question> allQuestions =
                questionRepository.findAll();

        if (allQuestions.isEmpty()) {

            throw new RuntimeException(
                    "No questions are available for the mixed quiz"
            );
        }


        // -----------------------------------------------------
        // Adjust requested count
        // -----------------------------------------------------

        if (questionCount > allQuestions.size()) {

            questionCount =
                    allQuestions.size();
        }


        // -----------------------------------------------------
        // Shuffle questions
        // -----------------------------------------------------

        List<Question> shuffledQuestions =
                new ArrayList<>(
                        allQuestions
                );

        Collections.shuffle(
                shuffledQuestions
        );


        // -----------------------------------------------------
        // Select random questions
        // -----------------------------------------------------

        List<Question> selectedQuestions =
                shuffledQuestions.subList(
                        0,
                        questionCount
                );


        // -----------------------------------------------------
        // Convert entity -> DTO
        // -----------------------------------------------------

        List<QuestionResponse> questionResponses =
                selectedQuestions
                        .stream()
                        .map(this::mapToResponse)
                        .toList();


        // -----------------------------------------------------
        // Return mixed quiz
        // -----------------------------------------------------

        return new MixedQuizResponse(
                null,
                "Mixed Mathematics Quiz",
                QuizType.MIXED,
                questionResponses
        );
    }


    // =========================================================
    // DEFAULT MIXED QUIZ
    // =========================================================

    public MixedQuizResponse generateDefaultMixedQuiz() {

        return generateMixedQuiz(10);
    }


    // =========================================================
    // GET RANDOM QUESTIONS
    // =========================================================

    public List<QuestionResponse> getRandomQuestions(
            Integer questionCount
    ) {

        if (questionCount == null ||
                questionCount <= 0) {

            throw new RuntimeException(
                    "Question count must be greater than 0"
            );
        }


        List<Question> allQuestions =
                questionRepository.findAll();

        if (allQuestions.isEmpty()) {

            throw new RuntimeException(
                    "No questions are available"
            );
        }


        if (questionCount > allQuestions.size()) {

            questionCount =
                    allQuestions.size();
        }


        List<Question> shuffledQuestions =
                new ArrayList<>(
                        allQuestions
                );

        Collections.shuffle(
                shuffledQuestions
        );


        return shuffledQuestions
                .subList(
                        0,
                        questionCount
                )
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private QuestionResponse mapToResponse(
            Question question
    ) {

        return new QuestionResponse(
                question.getId(),

                question.getQuiz() != null
                        ? question.getQuiz().getId()
                        : null,

                question.getQuestionText(),

                question.getOptionA(),

                question.getOptionB(),

                question.getOptionC(),

                question.getOptionD(),

                question.getCorrectAnswer(),

                question.getExplanation(),

                question.getMarks()
        );
    }
}