package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.quiz.QuizAttemptResponse;
import com.mathmentor.aibackend.dto.quiz.QuizResultResponse;
import com.mathmentor.aibackend.dto.quiz.QuizSubmissionRequest;

import com.mathmentor.aibackend.entity.Question;
import com.mathmentor.aibackend.entity.Quiz;
import com.mathmentor.aibackend.entity.QuizAnswer;
import com.mathmentor.aibackend.entity.QuizAttempt;
import com.mathmentor.aibackend.entity.User;

import com.mathmentor.aibackend.enums.QuizType;

import com.mathmentor.aibackend.repository.QuestionRepository;
import com.mathmentor.aibackend.repository.QuizAttemptRepository;
import com.mathmentor.aibackend.repository.QuizRepository;
import com.mathmentor.aibackend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuizAttemptService {

    private final QuizAttemptRepository quizAttemptRepository;

    private final QuizRepository quizRepository;

    private final QuestionRepository questionRepository;

    private final UserRepository userRepository;

    private final WeakTopicService weakTopicService;


    // =========================================================
    // SUBMIT QUIZ
    // =========================================================

    @Transactional
    public QuizResultResponse submitQuiz(
            Long userId,
            QuizSubmissionRequest request
    ) {

        // -----------------------------------------------------
        // Validate user
        // -----------------------------------------------------

        User user =
                userRepository
                        .findById(userId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found with id: "
                                                + userId
                                )
                        );


        if (request == null) {

            throw new RuntimeException(
                    "Quiz submission request is required"
            );
        }


        if (request.getQuizType() == null) {

            throw new RuntimeException(
                    "Quiz type is required"
            );
        }


        QuizType quizType =
                request.getQuizType();


        Quiz quiz = null;


        // =====================================================
        // NORMAL QUIZ
        // =====================================================

        if (quizType != QuizType.MIXED) {

            if (request.getQuizId() == null) {

                throw new RuntimeException(
                        "Quiz ID is required"
                );
            }


            quiz =
                    quizRepository
                            .findById(
                                    request.getQuizId()
                            )
                            .orElseThrow(() ->
                                    new RuntimeException(
                                            "Quiz not found with id: "
                                                    + request.getQuizId()
                                    )
                            );
        }


        // =====================================================
        // ANSWERS VALIDATION
        // =====================================================

        if (request.getAnswers() == null ||
                request.getAnswers().isEmpty()) {

            throw new RuntimeException(
                    "Answers are required"
            );
        }


        Set<Long> submittedQuestionIds =
                new HashSet<>();


        for (QuizSubmissionRequest.AnswerRequest answer
                : request.getAnswers()) {

            if (answer.getQuestionId() == null) {

                throw new RuntimeException(
                        "Question ID is required"
                );
            }


            if (!submittedQuestionIds.add(
                    answer.getQuestionId()
            )) {

                throw new RuntimeException(
                        "Duplicate question submitted: "
                                + answer.getQuestionId()
                );
            }
        }


        // =====================================================
        // GET QUESTIONS
        // =====================================================

        List<Question> questions;


        if (quizType == QuizType.MIXED) {

            questions =
                    questionRepository
                            .findAllById(
                                    submittedQuestionIds
                            );


            if (questions.size()
                    != submittedQuestionIds.size()) {

                throw new RuntimeException(
                        "One or more mixed quiz questions "
                                + "could not be found"
                );
            }

        } else {

            questions =
                    quiz.getQuestions();


            if (questions == null ||
                    questions.isEmpty()) {

                throw new RuntimeException(
                        "This quiz has no questions"
                );
            }


            Set<Long> validQuestionIds =
                    questions
                            .stream()
                            .map(Question::getId)
                            .collect(
                                    Collectors.toSet()
                            );


            if (!validQuestionIds.containsAll(
                    submittedQuestionIds
            )) {

                throw new RuntimeException(
                        "One or more submitted questions "
                                + "do not belong to this quiz"
                );
            }
        }


        // =====================================================
        // TOTAL MARKS
        // =====================================================

        int totalMarks =
                questions
                        .stream()
                        .mapToInt(
                                question ->
                                        question.getMarks() == null
                                                ? 0
                                                : question.getMarks()
                        )
                        .sum();


        // =====================================================
        // CREATE ATTEMPT
        // =====================================================

        QuizAttempt attempt =
                new QuizAttempt();

        attempt.setQuiz(quiz);

        attempt.setQuizType(
                quizType
        );

        attempt.setUser(user);

        attempt.setAttemptedAt(
                LocalDateTime.now()
        );

        attempt.setTotalMarks(
                totalMarks
        );


        // =====================================================
        // PROCESS ANSWERS
        // =====================================================

        int obtainedMarks = 0;

        int correctAnswers = 0;


        for (Question question :
                questions) {

            QuizSubmissionRequest.AnswerRequest submittedAnswer =
                    request.getAnswers()
                            .stream()
                            .filter(answer ->
                                    answer.getQuestionId()
                                            .equals(
                                                    question.getId()
                                            )
                            )
                            .findFirst()
                            .orElse(null);


            String selectedAnswer =
                    submittedAnswer == null
                            ? null
                            : submittedAnswer
                                    .getSelectedAnswer();


            boolean correct =
                    selectedAnswer != null
                    && question.getCorrectAnswer() != null
                    && selectedAnswer
                            .trim()
                            .equalsIgnoreCase(
                                    question
                                            .getCorrectAnswer()
                                            .trim()
                            );


            if (correct) {

                correctAnswers++;

                if (question.getMarks() != null) {

                    obtainedMarks +=
                            question.getMarks();
                }
            }


            QuizAnswer quizAnswer =
                    new QuizAnswer();

            quizAnswer.setAttempt(
                    attempt
            );

            quizAnswer.setQuestion(
                    question
            );

            quizAnswer.setSelectedAnswer(
                    selectedAnswer
            );

            quizAnswer.setCorrect(
                    correct
            );


            attempt.getAnswers().add(
                    quizAnswer
            );
        }


        // =====================================================
        // CALCULATE SCORE
        // =====================================================

        double score = 0.0;


        if (totalMarks > 0) {

            score =
                    (
                            (double) obtainedMarks
                                    /
                            totalMarks
                    ) * 100.0;
        }


        score =
                Math.round(
                        score * 100.0
                ) / 100.0;


        attempt.setScore(
                score
        );


        // =====================================================
        // SAVE ATTEMPT
        // =====================================================

        QuizAttempt savedAttempt =
                quizAttemptRepository
                        .save(attempt);


        // =====================================================
        // AUTOMATIC WEAKNESS DETECTION
        // =====================================================

        weakTopicService.analyzeQuizAttempt(
                savedAttempt
        );


        // =====================================================
        // PERFORMANCE
        // =====================================================

        String performanceLevel =
                classifyPerformance(
                        score
                );


        int totalQuestions =
                questions.size();


        int wrongAnswers =
                totalQuestions
                        - correctAnswers;


        // =====================================================
        // RETURN RESULT
        // =====================================================

        return new QuizResultResponse(
                quiz != null
                        ? quiz.getId()
                        : null,

                quizType,

                user.getId(),

                totalQuestions,

                correctAnswers,

                wrongAnswers,

                score,

                performanceLevel
        );
    }


    // =========================================================
    // GET ATTEMPT BY ID
    // =========================================================

    public QuizAttemptResponse getAttemptById(
            Long attemptId
    ) {

        QuizAttempt attempt =
                quizAttemptRepository
                        .findById(
                                attemptId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz attempt not found with id: "
                                                + attemptId
                                )
                        );

        return mapToResponse(
                attempt
        );
    }


    // =========================================================
    // GET USER ATTEMPTS
    // =========================================================

    public List<QuizAttemptResponse>
    getUserAttempts(
            Long userId
    ) {

        if (!userRepository.existsById(userId)) {

            throw new RuntimeException(
                    "User not found with id: "
                            + userId
            );
        }


        return quizAttemptRepository
                .findByUserId(
                        userId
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
    // GET QUIZ ATTEMPTS
    // =========================================================

    public List<QuizAttemptResponse>
    getQuizAttempts(
            Long quizId
    ) {

        if (!quizRepository.existsById(
                quizId
        )) {

            throw new RuntimeException(
                    "Quiz not found with id: "
                            + quizId
            );
        }


        return quizAttemptRepository
                .findByQuizId(
                        quizId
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
    // GET USER + QUIZ ATTEMPTS
    // =========================================================

    public List<QuizAttemptResponse>
    getUserQuizAttempts(
            Long userId,
            Long quizId
    ) {

        if (!userRepository.existsById(
                userId
        )) {

            throw new RuntimeException(
                    "User not found with id: "
                            + userId
            );
        }


        if (!quizRepository.existsById(
                quizId
        )) {

            throw new RuntimeException(
                    "Quiz not found with id: "
                            + quizId
            );
        }


        return quizAttemptRepository
                .findByUserIdAndQuizId(
                        userId,
                        quizId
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
    // GET USER MIXED QUIZ ATTEMPTS
    // =========================================================

    public List<QuizAttemptResponse>
    getUserMixedQuizAttempts(
            Long userId
    ) {

        if (!userRepository.existsById(
                userId
        )) {

            throw new RuntimeException(
                    "User not found with id: "
                            + userId
            );
        }


        return quizAttemptRepository
                .findByUserIdAndQuizType(
                        userId,
                        QuizType.MIXED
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
    // DELETE ATTEMPT
    // =========================================================

    public void deleteAttempt(
            Long attemptId
    ) {

        QuizAttempt attempt =
                quizAttemptRepository
                        .findById(
                                attemptId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz attempt not found with id: "
                                                + attemptId
                                )
                        );


        quizAttemptRepository.delete(
                attempt
        );
    }


    // =========================================================
    // PERFORMANCE CLASSIFICATION
    // =========================================================

    private String classifyPerformance(
            double score
    ) {

        if (score < 50.0) {
            return "WEAK";
        }

        if (score < 60.0) {
            return "MEDIUM";
        }

        if (score < 70.0) {
            return "GOOD";
        }

        return "EXCELLENT";
    }


    // =========================================================
    // ENTITY -> RESPONSE
    // =========================================================

    private QuizAttemptResponse mapToResponse(
            QuizAttempt attempt
    ) {

        Double score =
                attempt.getScore() == null
                        ? 0.0
                        : attempt.getScore();


        return new QuizAttemptResponse(
                attempt.getId(),

                attempt.getQuiz() != null
                        ? attempt.getQuiz().getId()
                        : null,

                attempt.getUser().getId(),

                attempt.getQuizType(),

                score,

                classifyPerformance(
                        score
                ),

                attempt.getAttemptedAt()
        );
    }
}