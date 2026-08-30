package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.quiz.QuizAnswerRequest;
import com.mathmentor.aibackend.dto.quiz.QuizAnswerResponse;

import com.mathmentor.aibackend.entity.Question;
import com.mathmentor.aibackend.entity.QuizAnswer;
import com.mathmentor.aibackend.entity.QuizAttempt;

import com.mathmentor.aibackend.repository.QuestionRepository;
import com.mathmentor.aibackend.repository.QuizAnswerRepository;
import com.mathmentor.aibackend.repository.QuizAttemptRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuizAnswerService {

    private final QuizAnswerRepository quizAnswerRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final QuestionRepository questionRepository;


    // =========================================================
    // CREATE ANSWER
    // =========================================================

    public QuizAnswerResponse createAnswer(
            QuizAnswerRequest request
    ) {

        QuizAttempt attempt =
                quizAttemptRepository
                        .findById(request.getAttemptId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz attempt not found with id: "
                                                + request.getAttemptId()
                                )
                        );

        Question question =
                questionRepository
                        .findById(request.getQuestionId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Question not found with id: "
                                                + request.getQuestionId()
                                )
                        );


        // -----------------------------------------------------
        // Check question belongs to attempt's quiz
        // -----------------------------------------------------

        if (attempt.getQuiz() == null ||
                question.getQuiz() == null ||
                !attempt.getQuiz()
                        .getId()
                        .equals(question.getQuiz().getId())) {

            throw new RuntimeException(
                    "Question does not belong to this quiz"
            );
        }


        // -----------------------------------------------------
        // Check duplicate answer
        // -----------------------------------------------------

        if (attempt.getAnswers() != null) {

            boolean alreadyAnswered =
                    attempt.getAnswers()
                            .stream()
                            .anyMatch(answer ->
                                    answer.getQuestion() != null
                                    && answer.getQuestion()
                                            .getId()
                                            .equals(
                                                    question.getId()
                                            )
                            );

            if (alreadyAnswered) {

                throw new RuntimeException(
                        "This question has already been answered"
                );
            }
        }


        // -----------------------------------------------------
        // Check answer
        // -----------------------------------------------------

        boolean correct =
                request.getSelectedAnswer() != null
                && question.getCorrectAnswer() != null
                && request.getSelectedAnswer()
                        .trim()
                        .equalsIgnoreCase(
                                question.getCorrectAnswer()
                                        .trim()
                        );


        // -----------------------------------------------------
        // Create entity
        // -----------------------------------------------------

        QuizAnswer answer =
                new QuizAnswer();

        answer.setAttempt(attempt);

        answer.setQuestion(question);

        answer.setSelectedAnswer(
                request.getSelectedAnswer()
        );

        answer.setCorrect(correct);


        QuizAnswer savedAnswer =
                quizAnswerRepository.save(answer);

        return mapToResponse(savedAnswer);
    }


    // =========================================================
    // GET ANSWER BY ID
    // =========================================================

    public QuizAnswerResponse getAnswerById(
            Long answerId
    ) {

        QuizAnswer answer =
                quizAnswerRepository
                        .findById(answerId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz answer not found with id: "
                                                + answerId
                                )
                        );

        return mapToResponse(answer);
    }


    // =========================================================
    // GET ALL ANSWERS
    // =========================================================

    public List<QuizAnswerResponse> getAllAnswers() {

        return quizAnswerRepository
                .findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET ANSWERS BY ATTEMPT
    // =========================================================

    public List<QuizAnswerResponse> getAnswersByAttempt(
            Long attemptId
    ) {

        QuizAttempt attempt =
                quizAttemptRepository
                        .findById(attemptId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz attempt not found with id: "
                                                + attemptId
                                )
                        );

        return quizAnswerRepository
                .findAll()
                .stream()
                .filter(answer ->
                        answer.getAttempt() != null
                        && answer.getAttempt()
                                .getId()
                                .equals(attempt.getId())
                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET ANSWERS BY QUESTION
    // =========================================================

    public List<QuizAnswerResponse> getAnswersByQuestion(
            Long questionId
    ) {

        Question question =
                questionRepository
                        .findById(questionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Question not found with id: "
                                                + questionId
                                )
                        );

        return quizAnswerRepository
                .findAll()
                .stream()
                .filter(answer ->
                        answer.getQuestion() != null
                        && answer.getQuestion()
                                .getId()
                                .equals(question.getId())
                )
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET CORRECT ANSWERS
    // =========================================================

    public List<QuizAnswerResponse>
    getCorrectAnswersByAttempt(
            Long attemptId
    ) {

        return getAnswersByAttempt(attemptId)
                .stream()
                .filter(QuizAnswerResponse::isCorrect)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET WRONG ANSWERS
    // =========================================================

    public List<QuizAnswerResponse>
    getWrongAnswersByAttempt(
            Long attemptId
    ) {

        return getAnswersByAttempt(attemptId)
                .stream()
                .filter(answer ->
                        !answer.isCorrect()
                )
                .collect(Collectors.toList());
    }


    // =========================================================
    // CHECK ANSWER
    // =========================================================

    public boolean isCorrect(Long answerId) {

        QuizAnswer answer =
                quizAnswerRepository
                        .findById(answerId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz answer not found with id: "
                                                + answerId
                                )
                        );

        return answer.isCorrect();
    }


    // =========================================================
    // UPDATE ANSWER
    // =========================================================

    public QuizAnswerResponse updateAnswer(
            Long answerId,
            QuizAnswerRequest request
    ) {

        QuizAnswer answer =
                quizAnswerRepository
                        .findById(answerId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz answer not found with id: "
                                                + answerId
                                )
                        );

        Question question =
                questionRepository
                        .findById(request.getQuestionId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Question not found with id: "
                                                + request.getQuestionId()
                                )
                        );


        boolean correct =
                request.getSelectedAnswer() != null
                && question.getCorrectAnswer() != null
                && request.getSelectedAnswer()
                        .trim()
                        .equalsIgnoreCase(
                                question.getCorrectAnswer()
                                        .trim()
                        );


        answer.setQuestion(question);

        answer.setSelectedAnswer(
                request.getSelectedAnswer()
        );

        answer.setCorrect(correct);


        QuizAnswer updatedAnswer =
                quizAnswerRepository.save(answer);

        return mapToResponse(updatedAnswer);
    }


    // =========================================================
    // DELETE ANSWER
    // =========================================================

    public void deleteAnswer(Long answerId) {

        QuizAnswer answer =
                quizAnswerRepository
                        .findById(answerId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz answer not found with id: "
                                                + answerId
                                )
                        );

        quizAnswerRepository.delete(answer);
    }


    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private QuizAnswerResponse mapToResponse(
            QuizAnswer answer
    ) {

        return new QuizAnswerResponse(

                answer.getId(),

                answer.getAttempt() != null
                        ? answer.getAttempt().getId()
                        : null,

                answer.getQuestion() != null
                        ? answer.getQuestion().getId()
                        : null,

                answer.getSelectedAnswer(),

                answer.isCorrect()
        );
    }
}
