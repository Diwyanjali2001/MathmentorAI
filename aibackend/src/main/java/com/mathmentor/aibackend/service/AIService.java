package com.mathmentor.aibackend.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import com.mathmentor.aibackend.dto.ai.AIQuestionRequest;
import com.mathmentor.aibackend.dto.ai.AIResponse;
import com.mathmentor.aibackend.dto.ai.AIWrongAnswerRequest;
import com.mathmentor.aibackend.dto.ai.ChatHistoryResponse;
import com.mathmentor.aibackend.dto.ai.StepExplanationResponse;

import com.mathmentor.aibackend.entity.ChatHistory;
import com.mathmentor.aibackend.entity.Question;
import com.mathmentor.aibackend.entity.User;

import com.mathmentor.aibackend.repository.ChatHistoryRepository;
import com.mathmentor.aibackend.repository.QuestionRepository;
import com.mathmentor.aibackend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AIService {

    private final QuestionRepository questionRepository;

    private final UserRepository userRepository;

    private final ChatHistoryRepository chatHistoryRepository;

    private final RestTemplate restTemplate;

    private final ObjectMapper objectMapper;

    /*
     * Python AI Module URL
     *
     * Flask is running on:
     * http://127.0.0.1:5000
     *
     * application.properties can override this using:
     *
     * ai.service.url=http://127.0.0.1:5000
     */
    @Value("${ai.service.url:http://127.0.0.1:5000}")
    private String aiServiceUrl;


    // =========================================================
    // ASK AI TUTOR
    // =========================================================

    @Transactional
    public AIResponse answerQuestion(
            AIQuestionRequest request
    ) {

        validateQuestionRequest(request);

        String question =
                request.getQuestion()
                        .trim();


        // -----------------------------------------------------
        // Send question to Python AI module
        // -----------------------------------------------------

        String aiAnswer =
                callPythonAITutor(request);


        // -----------------------------------------------------
        // Save chat history
        // -----------------------------------------------------

        saveChatHistory(
                request.getUserId(),
                question,
                aiAnswer
        );


        // -----------------------------------------------------
        // Return response
        // -----------------------------------------------------

        return new AIResponse(
                aiAnswer,
                "QUESTION_ANSWER"
        );
    }


    // =========================================================
    // CALL PYTHON AI MODULE
    // =========================================================

    private String callPythonAITutor(
            AIQuestionRequest request
    ) {

        String url =
                aiServiceUrl
                        + "/api/ai/tutor/ask";


        // -----------------------------------------------------
        // HTTP HEADERS
        // -----------------------------------------------------

        HttpHeaders headers =
                new HttpHeaders();

        headers.setContentType(
                MediaType.APPLICATION_JSON
        );

        headers.setAccept(
                List.of(
                        MediaType.APPLICATION_JSON
                )
        );


        // -----------------------------------------------------
        // REQUEST BODY
        // -----------------------------------------------------

        Map<String, Object> body =
                new HashMap<>();


        body.put(
                "question",
                request.getQuestion()
        );


        // -----------------------------------------------------
        // Language
        // -----------------------------------------------------

        body.put(
                "language",
                request.getLanguage() != null &&
                        !request.getLanguage().isBlank()
                        ? request.getLanguage()
                        : "en"
        );


        // -----------------------------------------------------
        // Grade
        // -----------------------------------------------------

        if (request.getGrade() != null) {

            body.put(
                    "grade",
                    request.getGrade()
            );
        }


        // -----------------------------------------------------
        // Topic
        // -----------------------------------------------------

        if (request.getTopic() != null &&
                !request.getTopic().isBlank()) {

            body.put(
                    "topic",
                    request.getTopic()
            );
        }


        // -----------------------------------------------------
        // Subtopic
        // -----------------------------------------------------

        if (request.getSubtopic() != null &&
                !request.getSubtopic().isBlank()) {

            body.put(
                    "subtopic",
                    request.getSubtopic()
            );
        }


        // -----------------------------------------------------
        // Topic ID
        // -----------------------------------------------------

        if (request.getTopicId() != null) {

            body.put(
                    "topicId",
                    request.getTopicId()
            );
        }


        // -----------------------------------------------------
        // Subtopic ID
        // -----------------------------------------------------

        if (request.getSubtopicId() != null) {

            body.put(
                    "subtopicId",
                    request.getSubtopicId()
            );
        }


        // -----------------------------------------------------
        // Lesson ID
        // -----------------------------------------------------

        if (request.getLessonId() != null) {

            body.put(
                    "lessonId",
                    request.getLessonId()
            );
        }


        // -----------------------------------------------------
        // Question ID
        //
        // IMPORTANT:
        // Question entity uses Long id.
        //
        // AIQuestionRequest also uses:
        //
        // private Long questionId;
        // -----------------------------------------------------

        if (request.getQuestionId() != null) {

            body.put(
                    "questionId",
                    request.getQuestionId()
            );
        }


        // -----------------------------------------------------
        // Lesson Content
        // -----------------------------------------------------

        if (request.getLessonContent() != null &&
                !request.getLessonContent().isBlank()) {

            body.put(
                    "lessonContent",
                    request.getLessonContent()
            );
        }


        // -----------------------------------------------------
        // HTTP ENTITY
        // -----------------------------------------------------

        HttpEntity<Map<String, Object>> entity =
                new HttpEntity<>(
                        body,
                        headers
                );


        // -----------------------------------------------------
        // SEND REQUEST
        // -----------------------------------------------------

        try {

            ResponseEntity<String> response =
                    restTemplate.exchange(
                            url,
                            HttpMethod.POST,
                            entity,
                            String.class
                    );


            // -------------------------------------------------
            // HTTP STATUS
            // -------------------------------------------------

            if (!response.getStatusCode()
                    .is2xxSuccessful()) {

                throw new RuntimeException(
                        "Python AI module returned HTTP status: "
                                + response.getStatusCode()
                );
            }


            // -------------------------------------------------
            // RESPONSE BODY
            // -------------------------------------------------

            String responseBody =
                    response.getBody();


            if (responseBody == null ||
                    responseBody.isBlank()) {

                throw new RuntimeException(
                        "Python AI module returned an empty response."
                );
            }


            // -------------------------------------------------
            // PARSE JSON
            // -------------------------------------------------

            JsonNode root =
                    objectMapper.readTree(
                            responseBody
                    );


            // -------------------------------------------------
            // GET answer
            // -------------------------------------------------

            JsonNode answerNode =
                    root.get("answer");


            if (answerNode == null ||
                    answerNode.isNull()) {

                throw new RuntimeException(
                        "Python AI module did not return "
                                + "an 'answer' field. Response: "
                                + responseBody
                );
            }


            // -------------------------------------------------
            // ANSWER IS STRING
            // -------------------------------------------------

            if (answerNode.isTextual()) {

                String answer =
                        answerNode.asText();


                if (answer == null ||
                        answer.isBlank()) {

                    throw new RuntimeException(
                            "Python AI module returned an empty answer."
                    );
                }


                return answer;
            }


            // -------------------------------------------------
            // ANSWER IS JSON OBJECT / ARRAY
            // -------------------------------------------------

            return answerNode.toString();

        } catch (RuntimeException e) {

            throw e;

        } catch (Exception e) {

            throw new RuntimeException(
                    "Unable to communicate with Python AI module at "
                            + url
                            + ". Error: "
                            + e.getMessage(),
                    e
            );
        }
    }


    // =========================================================
    // EXPLAIN WRONG ANSWER
    // =========================================================

    @Transactional
    public AIResponse explainWrongAnswer(
            AIWrongAnswerRequest request
    ) {

        validateWrongAnswerRequest(request);


        String response =
                buildWrongAnswerExplanation(
                        request
                );


        // -----------------------------------------------------
        // Save history
        // -----------------------------------------------------

        saveChatHistory(
                request.getUserId(),
                request.getQuestion(),
                response
        );


        return new AIResponse(
                response,
                "WRONG_ANSWER_EXPLANATION"
        );
    }


    // =========================================================
    // STEP-BY-STEP EXPLANATION
    // =========================================================

    @Transactional
    public StepExplanationResponse explainStepByStep(
            AIWrongAnswerRequest request
    ) {

        validateWrongAnswerRequest(request);


        String question =
                request.getQuestion()
                        .trim();


        /*
         * IMPORTANT:
         *
         * Your DTO does NOT have getStudentAnswer().
         *
         * It has:
         *
         * private String selectedAnswer;
         *
         * Therefore we MUST use getSelectedAnswer().
         */

        String selectedAnswer =
                request.getSelectedAnswer()
                        .trim();


        String correctAnswer =
                request.getCorrectAnswer()
                        .trim();


        // -----------------------------------------------------
        // Get stored explanation
        // -----------------------------------------------------

        String storedExplanation = null;


        if (request.getQuestionId() != null) {

            /*
             * QuestionRepository:
             *
             * JpaRepository<Question, Long>
             *
             * Therefore findById() requires Long.
             */

            Long questionId =
                    request.getQuestionId();


            Question questionEntity =
                    questionRepository
                            .findById(
                                    questionId
                            )
                            .orElse(null);


            if (questionEntity != null) {

                storedExplanation =
                        questionEntity.getExplanation();
            }
        }


        // -----------------------------------------------------
        // Generate steps
        // -----------------------------------------------------

        List<String> steps =
                generateSteps(
                        question,
                        selectedAnswer,
                        correctAnswer
                );


        // -----------------------------------------------------
        // Generate explanation
        // -----------------------------------------------------

        String explanation;


        if (storedExplanation != null &&
                !storedExplanation.isBlank()) {

            explanation =
                    storedExplanation;

        } else {

            explanation =
                    buildMathematicalExplanation(
                            question,
                            selectedAnswer,
                            correctAnswer
                    );
        }


        // -----------------------------------------------------
        // Save complete response in chat history
        // -----------------------------------------------------

        String historyResponse =
                buildStepHistoryResponse(
                        correctAnswer,
                        steps,
                        explanation
                );


        saveChatHistory(
                request.getUserId(),
                question,
                historyResponse
        );


        // -----------------------------------------------------
        // Return structured response
        // -----------------------------------------------------

        return new StepExplanationResponse(
                question,
                correctAnswer,
                steps,
                explanation
        );
    }


    // =========================================================
    // GET USER CHAT HISTORY
    // =========================================================

    public List<ChatHistoryResponse>
    getUserChatHistory(
            Long userId
    ) {

        validateUserExists(
                userId
        );


        return chatHistoryRepository
                .findByUserIdOrderByCreatedAtDesc(
                        userId
                )
                .stream()
                .map(
                        this::mapChatHistory
                )
                .toList();
    }


    // =========================================================
    // GET CHAT HISTORY BY ID
    // =========================================================

    public ChatHistoryResponse getChatHistoryById(
            Long historyId
    ) {

        validateId(
                historyId,
                "Chat history ID"
        );


        ChatHistory history =
                chatHistoryRepository
                        .findById(
                                historyId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Chat history not found with id: "
                                                + historyId
                                )
                        );


        return mapChatHistory(
                history
        );
    }


    // =========================================================
    // DELETE CHAT HISTORY BY ID
    // =========================================================

    @Transactional
    public void deleteChatHistory(
            Long historyId
    ) {

        validateId(
                historyId,
                "Chat history ID"
        );


        if (!chatHistoryRepository
                .existsById(historyId)) {

            throw new RuntimeException(
                    "Chat history not found with id: "
                            + historyId
            );
        }


        chatHistoryRepository.deleteById(
                historyId
        );
    }


    // =========================================================
    // DELETE MY CHAT HISTORY
    // =========================================================

    @Transactional
    public void deleteUserChatHistory(
            Long userId
    ) {

        validateUserExists(
                userId
        );


        List<ChatHistory> histories =
                chatHistoryRepository
                        .findByUserIdOrderByCreatedAtDesc(
                                userId
                        );


        if (!histories.isEmpty()) {

            chatHistoryRepository.deleteAll(
                    histories
            );
        }
    }


    // =========================================================
    // SAVE CHAT HISTORY
    // =========================================================

    private void saveChatHistory(
            Long userId,
            String userMessage,
            String aiResponse
    ) {

        validateUserExists(
                userId
        );


        User user =
                userRepository
                        .findById(
                                userId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "User not found with id: "
                                                + userId
                                )
                        );


        ChatHistory history =
                new ChatHistory();


        history.setUser(
                user
        );


        history.setUserMessage(
                userMessage
        );


        history.setAiResponse(
                aiResponse
        );


        /*
         * ChatHistory already has @PrePersist:
         *
         * createdAt = LocalDateTime.now()
         *
         * But explicitly setting it here is also safe.
         */

        history.setCreatedAt(
                LocalDateTime.now()
        );


        chatHistoryRepository.save(
                history
        );
    }


    // =========================================================
    // WRONG ANSWER EXPLANATION
    // =========================================================

    private String buildWrongAnswerExplanation(
            AIWrongAnswerRequest request
    ) {

        String selectedAnswer =
                request.getSelectedAnswer();


        String correctAnswer =
                request.getCorrectAnswer();


        return "Your answer was "
                + selectedAnswer
                + ", but the correct answer is "
                + correctAnswer
                + ".\n\n"
                + buildMathematicalExplanation(
                        request.getQuestion(),
                        selectedAnswer,
                        correctAnswer
                );
    }


    // =========================================================
    // GENERATE STEP-BY-STEP
    // =========================================================

    private List<String> generateSteps(
            String question,
            String selectedAnswer,
            String correctAnswer
    ) {

        List<String> steps =
                new ArrayList<>();


        String normalized =
                question
                        .toLowerCase()
                        .replaceAll(
                                "\\s+",
                                ""
                        );


        /*
         * -----------------------------------------------------
         * SIMPLE LINEAR EQUATION
         *
         * Example:
         *
         * 2x + 5 = 15
         *
         * -----------------------------------------------------
         */

        if (normalized.matches(
                ".*\\d+x[+\\-]\\d+=\\d+.*"
        )) {

            try {

                String equation =
                        normalized.replaceAll(
                                "[^0-9x+=\\-]",
                                ""
                        );


                int xIndex =
                        equation.indexOf(
                                'x'
                        );


                int equalIndex =
                        equation.indexOf(
                                '='
                        );


                String coefficientText =
                        equation.substring(
                                0,
                                xIndex
                        );


                String constantText =
                        equation.substring(
                                xIndex + 1,
                                equalIndex
                        );


                String rightText =
                        equation.substring(
                                equalIndex + 1
                        );


                double coefficient =
                        coefficientText.isEmpty()
                                ? 1
                                : Double.parseDouble(
                                        coefficientText
                                );


                double constant =
                        constantText.isEmpty()
                                ? 0
                                : Double.parseDouble(
                                        constantText
                                );


                double right =
                        Double.parseDouble(
                                rightText
                        );


                // ---------------------------------------------
                // Step 1
                // ---------------------------------------------

                steps.add(
                        "Start with: "
                                + question
                );


                // ---------------------------------------------
                // Step 2
                // ---------------------------------------------

                if (constant >= 0) {

                    steps.add(
                            "Subtract "
                                    + formatNumber(
                                            constant
                                    )
                                    + " from both sides."
                    );

                } else {

                    steps.add(
                            "Add "
                                    + formatNumber(
                                            Math.abs(
                                                    constant
                                            )
                                    )
                                    + " to both sides."
                    );
                }


                // ---------------------------------------------
                // Step 3
                // ---------------------------------------------

                double newRight =
                        right - constant;


                steps.add(
                        formatNumber(
                                coefficient
                        )
                                + "x = "
                                + formatNumber(
                                        newRight
                                )
                );


                // ---------------------------------------------
                // Step 4
                // ---------------------------------------------

                steps.add(
                        "Divide both sides by "
                                + formatNumber(
                                        coefficient
                                )
                                + "."
                );


                // ---------------------------------------------
                // Step 5
                // ---------------------------------------------

                double answer =
                        newRight /
                                coefficient;


                steps.add(
                        "x = "
                                + formatNumber(
                                        answer
                                )
                );


                // ---------------------------------------------
                // Step 6
                // ---------------------------------------------

                steps.add(
                        "Check: substitute x = "
                                + formatNumber(
                                        answer
                                )
                                + " into the original equation."
                );


                // ---------------------------------------------
                // Step 7
                // ---------------------------------------------

                steps.add(
                        "Therefore, the correct answer is x = "
                                + formatNumber(
                                        answer
                                )
                                + "."
                );


                return steps;

            } catch (Exception ignored) {

                /*
                 * If the equation parser cannot understand
                 * the question, continue to generic steps.
                 */
            }
        }


        // =====================================================
        // GENERIC STEPS
        // =====================================================

        steps.add(
                "Read the question carefully and identify "
                        + "the information that is given."
        );


        steps.add(
                "Identify exactly what you need to find."
        );


        steps.add(
                "Choose the appropriate mathematical rule, "
                        + "formula, or operation."
        );


        steps.add(
                "Apply the mathematical rule step by step."
        );


        steps.add(
                "Compare your answer ("
                        + selectedAnswer
                        + ") with the correct answer ("
                        + correctAnswer
                        + ")."
        );


        steps.add(
                "Check the final calculation to make sure "
                        + "the answer is correct."
        );


        return steps;
    }


    // =========================================================
    // MATHEMATICAL EXPLANATION
    // =========================================================

    private String buildMathematicalExplanation(
            String question,
            String selectedAnswer,
            String correctAnswer
    ) {

        String normalized =
                question
                        .toLowerCase()
                        .replaceAll(
                                "\\s+",
                                ""
                        );


        /*
         * -----------------------------------------------------
         * LINEAR EQUATION
         *
         * Example:
         * 2x + 5 = 15
         * -----------------------------------------------------
         */

        if (normalized.matches(
                ".*\\d+x[+\\-]\\d+=\\d+.*"
        )) {

            try {

                String equation =
                        normalized.replaceAll(
                                "[^0-9x+=\\-]",
                                ""
                        );


                int xIndex =
                        equation.indexOf(
                                'x'
                        );


                int equalIndex =
                        equation.indexOf(
                                '='
                        );


                String coefficientText =
                        equation.substring(
                                0,
                                xIndex
                        );


                String constantText =
                        equation.substring(
                                xIndex + 1,
                                equalIndex
                        );


                String rightText =
                        equation.substring(
                                equalIndex + 1
                        );


                double coefficient =
                        coefficientText.isEmpty()
                                ? 1
                                : Double.parseDouble(
                                        coefficientText
                                );


                double constant =
                        constantText.isEmpty()
                                ? 0
                                : Double.parseDouble(
                                        constantText
                                );


                double right =
                        Double.parseDouble(
                                rightText
                        );


                double newRight =
                        right - constant;


                double answer =
                        newRight /
                                coefficient;


                StringBuilder explanation =
                        new StringBuilder();


                explanation.append(
                        "Let's solve it step by step.\n\n"
                );


                explanation.append(
                        "1. Start with: "
                );


                explanation.append(
                        question
                );


                explanation.append(
                        "\n\n"
                );


                // ---------------------------------------------
                // Remove constant
                // ---------------------------------------------

                explanation.append(
                        "2. "
                );


                if (constant >= 0) {

                    explanation.append(
                            "Subtract "
                    );

                    explanation.append(
                            formatNumber(
                                    constant
                            )
                    );

                    explanation.append(
                            " from both sides."
                    );

                } else {

                    explanation.append(
                            "Add "
                    );

                    explanation.append(
                            formatNumber(
                                    Math.abs(
                                            constant
                                    )
                            )
                    );

                    explanation.append(
                            " to both sides."
                    );


                }


                explanation.append(
                        "\n\n"
                );


                // ---------------------------------------------
                // Simplify
                // ---------------------------------------------

                explanation.append(
                        "3. "
                );


                explanation.append(
                        formatNumber(
                                coefficient
                        )
                );


                explanation.append(
                        "x = "
                );


                explanation.append(
                        formatNumber(
                                newRight
                        )
                );


                explanation.append(
                        "\n\n"
                );


                // ---------------------------------------------
                // Divide
                // ---------------------------------------------

                explanation.append(
                        "4. Divide both sides by "
                );


                explanation.append(
                        formatNumber(
                                coefficient
                        )
                );


                explanation.append(
                        "."
                );


                explanation.append(
                        "\n\n"
                );


                // ---------------------------------------------
                // Final answer
                // ---------------------------------------------

                explanation.append(
                        "5. x = "
                );


                explanation.append(
                        formatNumber(
                                answer
                        )
                );


                explanation.append(
                        "\n\n"
                );


                explanation.append(
                        "Therefore, the correct answer is x = "
                );


                explanation.append(
                        formatNumber(
                                answer
                        )
                );


                explanation.append(
                        "."
                );


                return explanation.toString();

            } catch (Exception ignored) {

                /*
                 * Fall through to generic explanation.
                 */
            }
        }


        // =====================================================
        // GENERIC EXPLANATION
        // =====================================================

        return "Let's solve it step by step.\n\n"
                + "Question: "
                + question
                + "\n\n"
                + "Your answer: "
                + selectedAnswer
                + "\n\n"
                + "Correct answer: "
                + correctAnswer
                + "\n\n"
                + "Review each mathematical operation carefully "
                + "and compare your working with the correct answer.";
    }


    // =========================================================
    // BUILD STEP HISTORY RESPONSE
    // =========================================================

    private String buildStepHistoryResponse(
            String correctAnswer,
            List<String> steps,
            String explanation
    ) {

        StringBuilder builder =
                new StringBuilder();


        builder.append(
                explanation
        );


        builder.append(
                "\n\nCorrect Answer: "
        );


        builder.append(
                correctAnswer
        );


        builder.append(
                "\n\nSteps:\n"
        );


        for (int i = 0;
             i < steps.size();
             i++) {

            builder.append(
                    i + 1
            );


            builder.append(
                    ". "
            );


            builder.append(
                    steps.get(i)
            );


            builder.append(
                    "\n"
            );
        }


        return builder.toString();
    }


    // =========================================================
    // MAP CHAT HISTORY
    // =========================================================

    private ChatHistoryResponse mapChatHistory(
            ChatHistory history
    ) {

        /*
         * IMPORTANT:
         *
         * ChatHistoryResponse has FIVE fields:
         *
         * 1. id
         * 2. userId
         * 3. userMessage
         * 4. aiResponse
         * 5. createdAt
         *
         * Previous code had only FOUR arguments.
         */

        Long userId = null;


        if (history.getUser() != null) {

            userId =
                    history.getUser()
                            .getId();
        }


        return new ChatHistoryResponse(
                history.getId(),
                userId,
                history.getUserMessage(),
                history.getAiResponse(),
                history.getCreatedAt()
        );
    }


    // =========================================================
    // VALIDATE QUESTION REQUEST
    // =========================================================

    private void validateQuestionRequest(
            AIQuestionRequest request
    ) {

        if (request == null) {

            throw new RuntimeException(
                    "AI question request is required."
            );
        }


        if (request.getUserId() == null) {

            throw new RuntimeException(
                    "User ID is required."
            );
        }


        if (request.getQuestion() == null ||
                request.getQuestion().isBlank()) {

            throw new RuntimeException(
                    "Question is required."
            );
        }


        validateUserExists(
                request.getUserId()
        );
    }


    // =========================================================
    // VALIDATE WRONG ANSWER REQUEST
    // =========================================================

    private void validateWrongAnswerRequest(
            AIWrongAnswerRequest request
    ) {

        if (request == null) {

            throw new RuntimeException(
                    "AI wrong-answer request is required."
            );
        }


        if (request.getUserId() == null) {

            throw new RuntimeException(
                    "User ID is required."
            );
        }


        if (request.getQuestion() == null ||
                request.getQuestion().isBlank()) {

            throw new RuntimeException(
                    "Question is required."
            );
        }


        /*
         * Your actual DTO field is:
         *
         * selectedAnswer
         */

        if (request.getSelectedAnswer() == null ||
                request.getSelectedAnswer().isBlank()) {

            throw new RuntimeException(
                    "Selected answer is required."
            );
        }


        if (request.getCorrectAnswer() == null ||
                request.getCorrectAnswer().isBlank()) {

            throw new RuntimeException(
                    "Correct answer is required."
            );
        }


        validateUserExists(
                request.getUserId()
        );
    }


    // =========================================================
    // VALIDATE USER
    // =========================================================

    private void validateUserExists(
            Long userId
    ) {

        if (userId == null) {

            throw new RuntimeException(
                    "User ID is required."
            );
        }


        if (!userRepository
                .existsById(userId)) {

            throw new RuntimeException(
                    "User not found with id: "
                            + userId
            );
        }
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
                    fieldName
                            + " is required."
            );
        }


        if (id <= 0) {

            throw new RuntimeException(
                    fieldName
                            + " must be greater than 0."
            );
        }
    }


    // =========================================================
    // FORMAT NUMBER
    // =========================================================

    private String formatNumber(
            double value
    ) {

        if (value == (long) value) {

            return String.valueOf(
                    (long) value
            );
        }


        return String.valueOf(
                value
        );
    }
}