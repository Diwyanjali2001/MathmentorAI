package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.progress.ProgressResponse;
import com.mathmentor.aibackend.dto.progress.ProgressSummaryResponse;

import com.mathmentor.aibackend.entity.Lesson;
import com.mathmentor.aibackend.entity.LessonProgress;
import com.mathmentor.aibackend.entity.Progress;
import com.mathmentor.aibackend.entity.QuizAttempt;
import com.mathmentor.aibackend.entity.User;

import com.mathmentor.aibackend.repository.LessonProgressRepository;
import com.mathmentor.aibackend.repository.LessonRepository;
import com.mathmentor.aibackend.repository.ProgressRepository;
import com.mathmentor.aibackend.repository.QuizAttemptRepository;
import com.mathmentor.aibackend.repository.QuizRepository;
import com.mathmentor.aibackend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProgressService {

    private final ProgressRepository progressRepository;

    private final LessonProgressRepository lessonProgressRepository;

    private final LessonRepository lessonRepository;

    private final QuizAttemptRepository quizAttemptRepository;

    private final QuizRepository quizRepository;

    private final UserRepository userRepository;


    // =========================================================
    // GET USER PROGRESS
    // =========================================================

    public ProgressResponse getUserProgress(
            Long userId
    ) {

        User user = getUser(userId);

        Progress progress =
                getOrCreateProgress(user);

        refreshProgress(progress);

        return mapToResponse(progress);
    }


    // =========================================================
    // CALCULATE + SAVE USER PROGRESS
    // =========================================================

    @Transactional
    public ProgressResponse calculateProgress(
            Long userId
    ) {

        User user = getUser(userId);

        Progress progress =
                getOrCreateProgress(user);

        refreshProgress(progress);

        Progress savedProgress =
                progressRepository.save(progress);

        return mapToResponse(savedProgress);
    }


    // =========================================================
    // GET PROGRESS SUMMARY
    // =========================================================

    public ProgressSummaryResponse getProgressSummary(
            Long userId
    ) {

        User user = getUser(userId);

        Progress progress =
                getOrCreateProgress(user);

        refreshProgress(progress);


        int completedLessons =
                progress.getCompletedLessons() == null
                        ? 0
                        : progress.getCompletedLessons();


        int completedQuizzes =
                progress.getCompletedQuizzes() == null
                        ? 0
                        : progress.getCompletedQuizzes();


        double averageScore =
                progress.getAverageScore() == null
                        ? 0.0
                        : progress.getAverageScore();


        double overallProgress =
                progress.getOverallProgress() == null
                        ? 0.0
                        : progress.getOverallProgress();


        int totalLessons =
                getStudentTotalLessons(user);


        int totalQuizzes =
                getStudentTotalQuizzes(user);


        return new ProgressSummaryResponse(
                user.getId(),
                completedLessons,
                totalLessons,
                completedQuizzes,
                totalQuizzes,
                averageScore,
                overallProgress
        );
    }


    // =========================================================
    // GET TOPIC PROGRESS
    // =========================================================

    public ProgressResponse getTopicProgress(
            Long userId,
            Long topicId
    ) {

        User user = getUser(userId);


        List<Lesson> topicLessons =
                lessonRepository
                        .findAll()
                        .stream()
                        .filter(lesson -> {

                            if (lesson.getSubtopic() == null) {
                                return false;
                            }

                            if (lesson.getSubtopic()
                                    .getTopic() == null) {
                                return false;
                            }

                            return lesson.getSubtopic()
                                    .getTopic()
                                    .getId()
                                    .equals(topicId);
                        })
                        .toList();


        if (topicLessons.isEmpty()) {

            throw new RuntimeException(
                    "No lessons found for topic id: "
                            + topicId
            );
        }


        List<LessonProgress> userProgress =
                lessonProgressRepository
                        .findByUserId(userId);


        double totalProgress = 0.0;


        for (Lesson lesson : topicLessons) {

            double lessonProgress =
                    getLessonProgress(
                            lesson.getId(),
                            userProgress
                    );

            totalProgress +=
                    lessonProgress;
        }


        double topicProgress =
                totalProgress
                        / topicLessons.size();


        topicProgress =
                normalizePercentage(
                        topicProgress
                );


        ProgressResponse response =
                new ProgressResponse();

        response.setUserId(
                user.getId()
        );

        response.setTopicId(
                topicId
        );

        response.setProgressPercentage(
                topicProgress
        );

        return response;
    }


    // =========================================================
    // GET SUBTOPIC PROGRESS
    // =========================================================

    public ProgressResponse getSubtopicProgress(
            Long userId,
            Long subtopicId
    ) {

        User user = getUser(userId);


        List<Lesson> subtopicLessons =
                lessonRepository
                        .findAll()
                        .stream()
                        .filter(lesson -> {

                            if (lesson.getSubtopic() == null) {
                                return false;
                            }

                            return lesson.getSubtopic()
                                    .getId()
                                    .equals(
                                            subtopicId
                                    );
                        })
                        .toList();


        if (subtopicLessons.isEmpty()) {

            throw new RuntimeException(
                    "No lessons found for subtopic id: "
                            + subtopicId
            );
        }


        List<LessonProgress> userProgress =
                lessonProgressRepository
                        .findByUserId(userId);


        double totalProgress = 0.0;


        for (Lesson lesson : subtopicLessons) {

            double lessonProgress =
                    getLessonProgress(
                            lesson.getId(),
                            userProgress
                    );

            totalProgress +=
                    lessonProgress;
        }


        double subtopicProgress =
                totalProgress
                        / subtopicLessons.size();


        subtopicProgress =
                normalizePercentage(
                        subtopicProgress
                );


        Long topicId = null;


        Lesson firstLesson =
                subtopicLessons.get(0);


        if (firstLesson.getSubtopic() != null &&
                firstLesson.getSubtopic()
                        .getTopic() != null) {

            topicId =
                    firstLesson
                            .getSubtopic()
                            .getTopic()
                            .getId();
        }


        ProgressResponse response =
                new ProgressResponse();

        response.setUserId(
                user.getId()
        );

        response.setTopicId(
                topicId
        );

        response.setSubtopicId(
                subtopicId
        );

        response.setProgressPercentage(
                subtopicProgress
        );

        return response;
    }


    // =========================================================
    // RESET USER PROGRESS
    // =========================================================

    @Transactional
    public void resetProgress(
            Long userId
    ) {

        User user = getUser(userId);


        List<LessonProgress> lessonProgressList =
                lessonProgressRepository
                        .findByUserId(userId);


        for (LessonProgress lessonProgress :
                lessonProgressList) {

            lessonProgress.setProgressPercentage(
                    0.0
            );

            lessonProgress.setCompleted(
                    false
            );
        }


        lessonProgressRepository.saveAll(
                lessonProgressList
        );


        Progress progress =
                getOrCreateProgress(user);


        progress.setCompletedLessons(
                0
        );

        progress.setCompletedQuizzes(
                0
        );

        progress.setAverageScore(
                0.0
        );

        progress.setOverallProgress(
                0.0
        );


        progressRepository.save(
                progress
        );
    }


    // =========================================================
    // REFRESH PROGRESS
    // =========================================================

    private void refreshProgress(
            Progress progress
    ) {

        User user =
                progress.getUser();


        // -----------------------------------------------------
        // LESSON PROGRESS
        // -----------------------------------------------------

        List<LessonProgress> lessonProgressList =
                lessonProgressRepository
                        .findByUserId(
                                user.getId()
                        );


        int completedLessons =
                (int) lessonProgressList
                        .stream()
                        .filter(
                                LessonProgress::isCompleted
                        )
                        .count();


        progress.setCompletedLessons(
                completedLessons
        );


        // -----------------------------------------------------
        // QUIZ ATTEMPTS
        // -----------------------------------------------------

        List<QuizAttempt> quizAttempts =
                quizAttemptRepository
                        .findByUserId(
                                user.getId()
                        );


        int completedQuizzes =
                quizAttempts.size();


        progress.setCompletedQuizzes(
                completedQuizzes
        );


        // -----------------------------------------------------
        // AVERAGE QUIZ SCORE
        // -----------------------------------------------------

        double averageScore =
                quizAttempts
                        .stream()
                        .filter(attempt ->
                                attempt.getScore() != null
                        )
                        .mapToDouble(
                                QuizAttempt::getScore
                        )
                        .average()
                        .orElse(0.0);


        progress.setAverageScore(
                normalizePercentage(
                        averageScore
                )
        );


        // -----------------------------------------------------
        // GRADE-SPECIFIC OVERALL PROGRESS
        // -----------------------------------------------------

        double overallProgress =
                calculateOverallProgress(
                        user,
                        lessonProgressList
                );


        progress.setOverallProgress(
                overallProgress
        );
    }


    // =========================================================
    // CALCULATE OVERALL PROGRESS
    // =========================================================

    private double calculateOverallProgress(
            User user,
            List<LessonProgress> userProgress
    ) {

        // Student must have a grade
        if (user.getGrade() == null) {
            return 0.0;
        }


        Long gradeId =
                user.getGrade().getId();


        /*
         * Get only lessons belonging to
         * student's grade.
         */
        List<Lesson> gradeLessons =
                lessonRepository
                        .findAll()
                        .stream()
                        .filter(lesson ->
                                belongsToGrade(
                                        lesson,
                                        gradeId
                                )
                        )
                        .toList();


        if (gradeLessons.isEmpty()) {
            return 0.0;
        }


        double totalProgress = 0.0;


        /*
         * A lesson without a progress record
         * is considered 0%.
         */
        for (Lesson lesson :
                gradeLessons) {

            double lessonProgress =
                    getLessonProgress(
                            lesson.getId(),
                            userProgress
                    );

            totalProgress +=
                    lessonProgress;
        }


        double overallProgress =
                totalProgress
                        / gradeLessons.size();


        return normalizePercentage(
                overallProgress
        );
    }


    // =========================================================
    // GET STUDENT TOTAL LESSONS
    // =========================================================

    private int getStudentTotalLessons(
            User user
    ) {

        if (user.getGrade() == null) {
            return 0;
        }


        Long gradeId =
                user.getGrade().getId();


        return (int) lessonRepository
                .findAll()
                .stream()
                .filter(lesson ->
                        belongsToGrade(
                                lesson,
                                gradeId
                        )
                )
                .count();
    }


    // =========================================================
    // GET STUDENT TOTAL QUIZZES
    // =========================================================

    private int getStudentTotalQuizzes(
            User user
    ) {

        if (user.getGrade() == null) {
            return 0;
        }


        Long gradeId =
                user.getGrade().getId();


        return (int) quizRepository
                .findAll()
                .stream()
                .filter(quiz -> {

                    if (quiz.getSubtopic() == null) {
                        return false;
                    }

                    if (quiz.getSubtopic()
                            .getTopic() == null) {
                        return false;
                    }

                    if (quiz.getSubtopic()
                            .getTopic()
                            .getSubject() == null) {
                        return false;
                    }

                    if (quiz.getSubtopic()
                            .getTopic()
                            .getSubject()
                            .getGrade() == null) {
                        return false;
                    }

                    return quiz.getSubtopic()
                            .getTopic()
                            .getSubject()
                            .getGrade()
                            .getId()
                            .equals(gradeId);
                })
                .count();
    }


    // =========================================================
    // CHECK LESSON BELONGS TO GRADE
    // =========================================================

    private boolean belongsToGrade(
            Lesson lesson,
            Long gradeId
    ) {

        if (lesson == null) {
            return false;
        }


        if (lesson.getSubtopic() == null) {
            return false;
        }


        if (lesson.getSubtopic()
                .getTopic() == null) {
            return false;
        }


        if (lesson.getSubtopic()
                .getTopic()
                .getSubject() == null) {
            return false;
        }


        if (lesson.getSubtopic()
                .getTopic()
                .getSubject()
                .getGrade() == null) {
            return false;
        }


        return lesson.getSubtopic()
                .getTopic()
                .getSubject()
                .getGrade()
                .getId()
                .equals(
                        gradeId
                );
    }


    // =========================================================
    // GET INDIVIDUAL LESSON PROGRESS
    // =========================================================

    private double getLessonProgress(
            Long lessonId,
            List<LessonProgress> userProgress
    ) {

        if (userProgress == null ||
                userProgress.isEmpty()) {

            return 0.0;
        }


        return userProgress
                .stream()
                .filter(progress ->
                        progress.getLesson() != null
                        &&
                        progress.getLesson()
                                .getId()
                                .equals(
                                        lessonId
                                )
                )
                .map(
                        LessonProgress
                                ::getProgressPercentage
                )
                .filter(
                        value -> value != null
                )
                .findFirst()
                .orElse(0.0);
    }


    // =========================================================
    // GET OR CREATE PROGRESS
    // =========================================================

    private Progress getOrCreateProgress(
            User user
    ) {

        Progress existingProgress =
                progressRepository
                        .findByUserId(
                                user.getId()
                        )
                        .orElse(null);


        if (existingProgress != null) {
            return existingProgress;
        }


        Progress progress =
                new Progress();

        progress.setUser(
                user
        );

        progress.setCompletedLessons(
                0
        );

        progress.setCompletedQuizzes(
                0
        );

        progress.setAverageScore(
                0.0
        );

        progress.setOverallProgress(
                0.0
        );


        return progressRepository.save(
                progress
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
    // NORMALIZE PERCENTAGE
    // =========================================================

    private double normalizePercentage(
            double value
    ) {

        double normalized =
                Math.min(
                        100.0,
                        Math.max(
                                0.0,
                                value
                        )
                );


        return Math.round(
                normalized * 100.0
        ) / 100.0;
    }


    // =========================================================
    // ENTITY -> RESPONSE
    // =========================================================

    private ProgressResponse mapToResponse(
            Progress progress
    ) {

        ProgressResponse response =
                new ProgressResponse();

        response.setId(
                progress.getId()
        );

        response.setUserId(
                progress.getUser()
                        .getId()
        );

        response.setProgressPercentage(
                progress.getOverallProgress() == null
                        ? 0.0
                        : progress.getOverallProgress()
        );

        return response;
    }
}