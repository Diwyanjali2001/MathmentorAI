package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.lesson.LessonProgressResponse;
import com.mathmentor.aibackend.dto.progress.ProgressSummaryResponse;
import com.mathmentor.aibackend.dto.progress.StudentReportResponse;
import com.mathmentor.aibackend.dto.quiz.QuizAttemptResponse;
import com.mathmentor.aibackend.dto.weaktopic.WeakTopicResponse;

import com.mathmentor.aibackend.entity.LessonProgress;
import com.mathmentor.aibackend.entity.QuizAttempt;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.entity.WeakTopic;

import com.mathmentor.aibackend.repository.LessonProgressRepository;
import com.mathmentor.aibackend.repository.QuizAttemptRepository;
import com.mathmentor.aibackend.repository.UserRepository;
import com.mathmentor.aibackend.repository.WeakTopicRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StudentReportService {

    private final UserRepository userRepository;

    private final LessonProgressRepository lessonProgressRepository;

    private final QuizAttemptRepository quizAttemptRepository;

    private final WeakTopicRepository weakTopicRepository;

    private final ProgressService progressService;


    // =========================================================
    // GET COMPLETE STUDENT REPORT
    // =========================================================

    public StudentReportResponse getStudentReport(
            Long userId
    ) {

        User user =
                getUser(userId);


        // -----------------------------------------------------
        // Get progress summary
        // -----------------------------------------------------

        ProgressSummaryResponse summary =
                progressService.getProgressSummary(
                        userId
                );


        // -----------------------------------------------------
        // Lesson history
        // -----------------------------------------------------

        List<LessonProgress> lessonProgressList =
                lessonProgressRepository
                        .findByUserId(userId);


        // -----------------------------------------------------
        // Quiz history
        // -----------------------------------------------------

        List<QuizAttempt> quizAttempts =
                quizAttemptRepository
                        .findByUserId(userId);


        // -----------------------------------------------------
        // Weak topics
        // -----------------------------------------------------

        List<WeakTopicResponse> weakTopicResponses =
                weakTopicRepository
                        .findAll()
                        .stream()
                        .filter(weakTopic ->
                                weakTopic.getUser() != null
                                &&
                                weakTopic.getUser()
                                        .getId()
                                        .equals(userId)
                        )
                        .map(
                                this::mapWeakTopic
                        )
                        .collect(
                                Collectors.toList()
                        );


        // -----------------------------------------------------
        // Quiz DTO history
        // -----------------------------------------------------

        List<QuizAttemptResponse> quizHistory =
                quizAttempts
                        .stream()
                        .map(
                                this::mapQuizAttempt
                        )
                        .collect(
                                Collectors.toList()
                        );


        // -----------------------------------------------------
        // Lesson DTO history
        // -----------------------------------------------------

        List<LessonProgressResponse> lessonHistory =
                lessonProgressList
                        .stream()
                        .map(
                                this::mapLessonProgress
                        )
                        .collect(
                                Collectors.toList()
                        );


        // -----------------------------------------------------
        // Performance level
        // -----------------------------------------------------

        String performanceLevel =
                classifyPerformance(
                        summary.getAverageScore()
                );


        // -----------------------------------------------------
        // Create report
        // -----------------------------------------------------

        return new StudentReportResponse(

                user.getId(),

                user.getName(),

                user.getEmail(),

                summary.getCompletedLessons(),

                summary.getTotalLessons(),

                summary.getCompletedQuizzes(),

                summary.getTotalQuizzes(),

                summary.getAverageScore(),

                summary.getOverallProgress(),

                weakTopicResponses.size(),

                performanceLevel,

                weakTopicResponses,

                quizHistory,

                lessonHistory
        );
    }


    // =========================================================
    // GET STUDENT WEAK TOPICS
    // =========================================================

    public List<WeakTopicResponse>
    getStudentWeakTopics(
            Long userId
    ) {

        getUser(userId);

        return weakTopicRepository
                .findAll()
                .stream()
                .filter(weakTopic ->
                        weakTopic.getUser() != null
                        &&
                        weakTopic.getUser()
                                .getId()
                                .equals(userId)
                )
                .map(
                        this::mapWeakTopic
                )
                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // GET STUDENT QUIZ HISTORY
    // =========================================================

    public List<QuizAttemptResponse>
    getQuizHistory(
            Long userId
    ) {

        getUser(userId);

        return quizAttemptRepository
                .findByUserId(userId)
                .stream()
                .map(
                        this::mapQuizAttempt
                )
                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // GET STUDENT LESSON HISTORY
    // =========================================================

    public List<LessonProgressResponse>
    getLessonHistory(
            Long userId
    ) {

        getUser(userId);

        return lessonProgressRepository
                .findByUserId(userId)
                .stream()
                .map(
                        this::mapLessonProgress
                )
                .collect(
                        Collectors.toList()
                );
    }


    // =========================================================
    // GET USER
    // =========================================================

    private User getUser(
            Long userId
    ) {

        if (userId == null) {

            throw new RuntimeException(
                    "User ID is required"
            );
        }

        return userRepository
                .findById(userId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with id: "
                                        + userId
                        )
                );
    }


    // =========================================================
    // PERFORMANCE CLASSIFICATION
    // =========================================================

    private String classifyPerformance(
            Double score
    ) {

        if (score == null) {
            return "WEAK";
        }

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
    // WEAK TOPIC -> DTO
    // =========================================================

    private WeakTopicResponse mapWeakTopic(
            WeakTopic weakTopic
    ) {

        Long userId =
                weakTopic.getUser() != null
                        ? weakTopic.getUser().getId()
                        : null;


        Long topicId =
                weakTopic.getTopic() != null
                        ? weakTopic.getTopic().getId()
                        : null;


        String topicName =
                weakTopic.getTopic() != null
                        ? weakTopic.getTopic().getName()
                        : null;


        Long subtopicId =
                weakTopic.getSubtopic() != null
                        ? weakTopic.getSubtopic().getId()
                        : null;


        String subtopicName =
                weakTopic.getSubtopic() != null
                        ? weakTopic.getSubtopic().getName()
                        : null;


        return new WeakTopicResponse(
                weakTopic.getId(),
                userId,
                topicId,
                topicName,
                subtopicId,
                subtopicName,
                weakTopic.getScore(),
                weakTopic.getWeaknessLevel()
        );
    }


    // =========================================================
    // QUIZ ATTEMPT -> DTO
    // =========================================================

    private QuizAttemptResponse mapQuizAttempt(
            QuizAttempt attempt
    ) {

        Double score =
                attempt.getScore() == null
                        ? 0.0
                        : attempt.getScore();


        Long quizId =
                attempt.getQuiz() != null
                        ? attempt.getQuiz().getId()
                        : null;


        return new QuizAttemptResponse(
                attempt.getId(),
                quizId,
                attempt.getUser().getId(),
                attempt.getQuizType(),
                score,
                classifyPerformance(score),
                attempt.getAttemptedAt()
        );
    }


    // =========================================================
    // LESSON PROGRESS -> DTO
    // =========================================================

    private LessonProgressResponse mapLessonProgress(
            LessonProgress progress
    ) {

        Long lessonId =
                progress.getLesson() != null
                        ? progress.getLesson().getId()
                        : null;


        Long userId =
                progress.getUser() != null
                        ? progress.getUser().getId()
                        : null;


        Double percentage =
                progress.getProgressPercentage() == null
                        ? 0.0
                        : progress.getProgressPercentage();


        return new LessonProgressResponse(
                progress.getId(),
                lessonId,
                userId,
                progress.isCompleted(),
                percentage
        );
    }
}