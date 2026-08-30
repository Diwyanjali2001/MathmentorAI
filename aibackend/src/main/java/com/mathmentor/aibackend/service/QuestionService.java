package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.quiz.QuestionRequest;
import com.mathmentor.aibackend.dto.quiz.QuestionResponse;
import com.mathmentor.aibackend.dto.quiz.StudentQuestionResponse;
import com.mathmentor.aibackend.entity.Question;
import com.mathmentor.aibackend.entity.Quiz;
import com.mathmentor.aibackend.repository.QuestionRepository;
import com.mathmentor.aibackend.repository.QuizRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final QuizRepository quizRepository;


    // =========================================================
    // CREATE QUESTION
    // =========================================================

    @Transactional
    public QuestionResponse createQuestion(
            QuestionRequest request
    ) {

        validateQuestionRequest(request);

        Quiz quiz =
                quizRepository
                        .findById(request.getQuizId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz not found with id: "
                                                + request.getQuizId()
                                )
                        );

        Question question = new Question();

        question.setQuestionText(
                request.getQuestionText().trim()
        );

        question.setOptionA(
                request.getOptionA().trim()
        );

        question.setOptionB(
                request.getOptionB().trim()
        );

        question.setOptionC(
                request.getOptionC().trim()
        );

        question.setOptionD(
                request.getOptionD().trim()
        );

        question.setCorrectAnswer(
                request.getCorrectAnswer()
                        .trim()
                        .toUpperCase()
        );

        question.setExplanation(
                request.getExplanation()
        );

        question.setMarks(
                request.getMarks()
        );

        question.setQuiz(
                quiz
        );

        Question savedQuestion =
                questionRepository.save(question);

        return mapToTeacherResponse(savedQuestion);
    }


    // =========================================================
    // GET QUESTION BY ID - STUDENT
    // =========================================================

    public StudentQuestionResponse getStudentQuestionById(
            Long questionId
    ) {

        validateId(questionId, "Question ID");

        Question question =
                questionRepository
                        .findById(questionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Question not found with id: "
                                                + questionId
                                )
                        );

        return mapToStudentResponse(question);
    }


    // =========================================================
    // GET ALL QUESTIONS - TEACHER
    // =========================================================

    public List<QuestionResponse> getAllQuestions() {

        return questionRepository
                .findAll()
                .stream()
                .map(this::mapToTeacherResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET ALL QUESTIONS - STUDENT
    // =========================================================

    public List<StudentQuestionResponse>
    getAllStudentQuestions() {

        return questionRepository
                .findAll()
                .stream()
                .map(this::mapToStudentResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET QUESTIONS BY QUIZ - STUDENT
    // =========================================================

    public List<StudentQuestionResponse>
    getStudentQuestionsByQuiz(
            Long quizId
    ) {

        validateId(quizId, "Quiz ID");

        Quiz quiz =
                quizRepository
                        .findById(quizId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz not found with id: "
                                                + quizId
                                )
                        );

        if (quiz.getQuestions() == null) {
            return List.of();
        }

        return quiz.getQuestions()
                .stream()
                .map(this::mapToStudentResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // GET QUESTIONS BY QUIZ - TEACHER
    // =========================================================

    public List<QuestionResponse>
    getTeacherQuestionsByQuiz(
            Long quizId
    ) {

        validateId(quizId, "Quiz ID");

        Quiz quiz =
                quizRepository
                        .findById(quizId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz not found with id: "
                                                + quizId
                                )
                        );

        if (quiz.getQuestions() == null) {
            return List.of();
        }

        return quiz.getQuestions()
                .stream()
                .map(this::mapToTeacherResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // UPDATE QUESTION
    // =========================================================

    @Transactional
    public QuestionResponse updateQuestion(
            Long questionId,
            QuestionRequest request
    ) {

        validateId(questionId, "Question ID");

        validateQuestionRequest(request);

        Question question =
                questionRepository
                        .findById(questionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Question not found with id: "
                                                + questionId
                                )
                        );

        Quiz quiz =
                quizRepository
                        .findById(request.getQuizId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Quiz not found with id: "
                                                + request.getQuizId()
                                )
                        );

        question.setQuestionText(
                request.getQuestionText().trim()
        );

        question.setOptionA(
                request.getOptionA().trim()
        );

        question.setOptionB(
                request.getOptionB().trim()
        );

        question.setOptionC(
                request.getOptionC().trim()
        );

        question.setOptionD(
                request.getOptionD().trim()
        );

        question.setCorrectAnswer(
                request.getCorrectAnswer()
                        .trim()
                        .toUpperCase()
        );

        question.setExplanation(
                request.getExplanation()
        );

        question.setMarks(
                request.getMarks()
        );

        question.setQuiz(
                quiz
        );

        Question updatedQuestion =
                questionRepository.save(question);

        return mapToTeacherResponse(updatedQuestion);
    }


    // =========================================================
    // DELETE QUESTION
    // =========================================================

    @Transactional
    public void deleteQuestion(
            Long questionId
    ) {

        validateId(questionId, "Question ID");

        Question question =
                questionRepository
                        .findById(questionId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Question not found with id: "
                                                + questionId
                                )
                        );

        questionRepository.delete(question);
    }


    // =========================================================
    // CHECK QUESTION EXISTS
    // =========================================================

    public boolean questionExists(
            Long questionId
    ) {

        validateId(questionId, "Question ID");

        return questionRepository.existsById(questionId);
    }


    // =========================================================
    // VALIDATE ID
    // =========================================================

    private void validateId(
            Long id,
            String fieldName
    ) {

        if (id == null) {

            throw new RuntimeException(
                    fieldName + " is required"
            );
        }

        if (id <= 0) {

            throw new RuntimeException(
                    fieldName + " must be greater than 0"
            );
        }
    }


    // =========================================================
    // VALIDATE QUESTION REQUEST
    // =========================================================

    private void validateQuestionRequest(
            QuestionRequest request
    ) {

        if (request == null) {

            throw new RuntimeException(
                    "Question request is required"
            );
        }

        if (request.getQuizId() == null) {

            throw new RuntimeException(
                    "Quiz ID is required"
            );
        }

        if (request.getQuestionText() == null ||
                request.getQuestionText().isBlank()) {

            throw new RuntimeException(
                    "Question text is required"
            );
        }

        if (request.getOptionA() == null ||
                request.getOptionA().isBlank()) {

            throw new RuntimeException(
                    "Option A is required"
            );
        }

        if (request.getOptionB() == null ||
                request.getOptionB().isBlank()) {

            throw new RuntimeException(
                    "Option B is required"
            );
        }

        if (request.getOptionC() == null ||
                request.getOptionC().isBlank()) {

            throw new RuntimeException(
                    "Option C is required"
            );
        }

        if (request.getOptionD() == null ||
                request.getOptionD().isBlank()) {

            throw new RuntimeException(
                    "Option D is required"
            );
        }

        if (request.getCorrectAnswer() == null ||
                request.getCorrectAnswer().isBlank()) {

            throw new RuntimeException(
                    "Correct answer is required"
            );
        }

        if (request.getMarks() == null) {

            throw new RuntimeException(
                    "Marks are required"
            );
        }

        if (request.getMarks() <= 0) {

            throw new RuntimeException(
                    "Marks must be greater than 0"
            );
        }

        String correctAnswer =
                request.getCorrectAnswer()
                        .trim()
                        .toUpperCase();

        if (!correctAnswer.equals("A") &&
                !correctAnswer.equals("B") &&
                !correctAnswer.equals("C") &&
                !correctAnswer.equals("D")) {

            throw new RuntimeException(
                    "Correct answer must be A, B, C or D"
            );
        }
    }


    // =========================================================
    // ENTITY -> TEACHER RESPONSE
    // =========================================================

    private QuestionResponse mapToTeacherResponse(
            Question question
    ) {

        Long quizId = null;

        if (question.getQuiz() != null) {
            quizId = question.getQuiz().getId();
        }

        return new QuestionResponse(
                question.getId(),
                quizId,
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


    // =========================================================
    // ENTITY -> STUDENT RESPONSE
    // =========================================================

    private StudentQuestionResponse mapToStudentResponse(
            Question question
    ) {

        Long quizId = null;

        if (question.getQuiz() != null) {
            quizId = question.getQuiz().getId();
        }

        return new StudentQuestionResponse(
                question.getId(),
                quizId,
                question.getQuestionText(),
                question.getOptionA(),
                question.getOptionB(),
                question.getOptionC(),
                question.getOptionD(),
                question.getMarks()
        );
    }
}