package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.quiz.QuizRequest;
import com.mathmentor.aibackend.dto.quiz.QuizResponse;
import com.mathmentor.aibackend.entity.Quiz;
import com.mathmentor.aibackend.entity.Subtopic;
import com.mathmentor.aibackend.enums.DifficultyLevel;
import com.mathmentor.aibackend.repository.QuizRepository;
import com.mathmentor.aibackend.repository.SubTopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuizService {

    private final QuizRepository quizRepository;

    private final SubTopicRepository subTopicRepository;


    // =========================================================
    // CREATE QUIZ
    // =========================================================

    public QuizResponse createQuiz(
            QuizRequest request
    ) {

        validateQuizRequest(request);

        Subtopic subtopic =
                subTopicRepository
                        .findById(
                                request.getSubtopicId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Subtopic not found with id: "
                                                + request.getSubtopicId()
                                )
                        );


        Quiz quiz =
                new Quiz();

        quiz.setTitle(
                request.getTitle().trim()
        );

        quiz.setDescription(
                request.getDescription()
        );

        quiz.setSubtopic(
                subtopic
        );

        quiz.setDifficultyLevel(
                request.getDifficultyLevel()
        );


        Quiz savedQuiz =
                quizRepository.save(quiz);

        return mapToResponse(
                savedQuiz
        );
    }


    // =========================================================
    // GET QUIZ BY ID
    // =========================================================

    public QuizResponse getQuizById(
            Long quizId
    ) {

        Quiz quiz =
                quizRepository
                        .findById(quizId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz not found with id: "
                                                + quizId
                                )
                        );

        return mapToResponse(
                quiz
        );
    }


    // =========================================================
    // GET ALL QUIZZES
    // =========================================================

    public List<QuizResponse> getAllQuizzes() {

        return quizRepository
                .findAll()
                .stream()
                .map(
                        this::mapToResponse
                )
                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // GET QUIZZES BY SUBTOPIC
    // =========================================================

    public List<QuizResponse> getQuizzesBySubtopic(
            Long subtopicId
    ) {

        if (!subTopicRepository.existsById(
                subtopicId
        )) {

            throw new RuntimeException(
                    "Subtopic not found with id: "
                            + subtopicId
            );
        }


        return quizRepository
                .findBySubtopicId(
                        subtopicId
                )
                .stream()
                .map(
                        this::mapToResponse
                )
                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // GET QUIZZES BY DIFFICULTY
    // =========================================================

    public List<QuizResponse> getQuizzesByDifficulty(
            DifficultyLevel difficultyLevel
    ) {

        if (difficultyLevel == null) {

            throw new RuntimeException(
                    "Difficulty level is required"
            );
        }


        return quizRepository
                .findByDifficultyLevel(
                        difficultyLevel
                )
                .stream()
                .map(
                        this::mapToResponse
                )
                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // GET QUIZZES BY SUBTOPIC + DIFFICULTY
    // =========================================================

    public List<QuizResponse>
    getQuizzesBySubtopicAndDifficulty(
            Long subtopicId,
            DifficultyLevel difficultyLevel
    ) {

        if (!subTopicRepository.existsById(
                subtopicId
        )) {

            throw new RuntimeException(
                    "Subtopic not found with id: "
                            + subtopicId
            );
        }


        if (difficultyLevel == null) {

            throw new RuntimeException(
                    "Difficulty level is required"
            );
        }


        return quizRepository
                .findBySubtopicIdAndDifficultyLevel(
                        subtopicId,
                        difficultyLevel
                )
                .stream()
                .map(
                        this::mapToResponse
                )
                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // SEARCH QUIZZES
    // =========================================================

    public List<QuizResponse> searchQuizzes(
            String keyword
    ) {

        List<Quiz> quizzes =
                quizRepository.findAll();


        if (keyword == null ||
                keyword.isBlank()) {

            return quizzes
                    .stream()
                    .map(
                            this::mapToResponse
                    )
                    .collect(
                            Collectors.toList()
                    );
        }


        String searchKeyword =
                keyword.trim()
                        .toLowerCase();


        return quizzes
                .stream()
                .filter(quiz -> {

                    boolean titleMatch =
                            quiz.getTitle() != null
                            &&
                            quiz.getTitle()
                                    .toLowerCase()
                                    .contains(
                                            searchKeyword
                                    );


                    boolean descriptionMatch =
                            quiz.getDescription() != null
                            &&
                            quiz.getDescription()
                                    .toLowerCase()
                                    .contains(
                                            searchKeyword
                                    );


                    return titleMatch
                            || descriptionMatch;
                })
                .map(
                        this::mapToResponse
                )
                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // UPDATE QUIZ
    // =========================================================

    public QuizResponse updateQuiz(
            Long quizId,
            QuizRequest request
    ) {

        validateQuizRequest(request);


        Quiz quiz =
                quizRepository
                        .findById(quizId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz not found with id: "
                                                + quizId
                                )
                        );


        Subtopic subtopic =
                subTopicRepository
                        .findById(
                                request.getSubtopicId()
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Subtopic not found with id: "
                                                + request.getSubtopicId()
                                )
                        );


        quiz.setTitle(
                request.getTitle().trim()
        );

        quiz.setDescription(
                request.getDescription()
        );

        quiz.setSubtopic(
                subtopic
        );

        quiz.setDifficultyLevel(
                request.getDifficultyLevel()
        );


        Quiz updatedQuiz =
                quizRepository.save(
                        quiz
                );


        return mapToResponse(
                updatedQuiz
        );
    }


    // =========================================================
    // DELETE QUIZ
    // =========================================================

    public void deleteQuiz(
            Long quizId
    ) {

        Quiz quiz =
                quizRepository
                        .findById(quizId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz not found with id: "
                                                + quizId
                                )
                        );


        quizRepository.delete(
                quiz
        );
    }


    // =========================================================
    // CHECK QUIZ EXISTS
    // =========================================================

    public boolean quizExists(
            Long quizId
    ) {

        return quizRepository
                .existsById(
                        quizId
                );
    }


    // =========================================================
    // VALIDATE QUIZ REQUEST
    // =========================================================

    private void validateQuizRequest(
            QuizRequest request
    ) {

        if (request == null) {

            throw new RuntimeException(
                    "Quiz request is required"
            );
        }


        if (request.getTitle() == null ||
                request.getTitle().isBlank()) {

            throw new RuntimeException(
                    "Quiz title is required"
            );
        }


        if (request.getSubtopicId() == null) {

            throw new RuntimeException(
                    "Subtopic is required"
            );
        }


        if (request.getDifficultyLevel() == null) {

            throw new RuntimeException(
                    "Difficulty level is required"
            );
        }
    }


    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private QuizResponse mapToResponse(
            Quiz quiz
    ) {

        Long subtopicId =
                quiz.getSubtopic() != null
                        ? quiz.getSubtopic()
                                .getId()
                        : null;


        String subtopicName =
                quiz.getSubtopic() != null
                        ? quiz.getSubtopic()
                                .getName()
                        : null;


        return new QuizResponse(
                quiz.getId(),
                quiz.getTitle(),
                quiz.getDescription(),
                subtopicId,
                subtopicName,
                quiz.getDifficultyLevel()
        );
    }
}