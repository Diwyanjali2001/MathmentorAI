package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.lesson.LessonProgressResponse;
import com.mathmentor.aibackend.entity.Lesson;
import com.mathmentor.aibackend.entity.LessonProgress;
import com.mathmentor.aibackend.entity.User;
import com.mathmentor.aibackend.repository.LessonProgressRepository;
import com.mathmentor.aibackend.repository.LessonRepository;
import com.mathmentor.aibackend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LessonProgressService {

    private final LessonProgressRepository lessonProgressRepository;
    private final LessonRepository lessonRepository;
    private final UserRepository userRepository;


    // =========================================================
    // START LESSON
    // =========================================================

    public LessonProgressResponse startLesson(
            Long userId,
            Long lessonId
    ) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with id: " + userId
                        )
                );

        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Lesson not found with id: " + lessonId
                        )
                );

        LessonProgress progress =
                lessonProgressRepository
                        .findByUserIdAndLessonId(
                                userId,
                                lessonId
                        )
                        .orElse(null);

        // Create progress if it does not exist
        if (progress == null) {

            progress = new LessonProgress();

            progress.setUser(user);
            progress.setLesson(lesson);
            progress.setCompleted(false);
            progress.setProgressPercentage(0.0);
        }

        LessonProgress savedProgress =
                lessonProgressRepository.save(progress);

        return mapToResponse(savedProgress);
    }


    // =========================================================
    // UPDATE PROGRESS
    // =========================================================

    public LessonProgressResponse updateProgress(
            Long userId,
            Long lessonId,
            Double progressPercentage
    ) {

        if (progressPercentage == null) {

            throw new RuntimeException(
                    "Progress percentage is required"
            );
        }

        if (progressPercentage < 0.0 ||
                progressPercentage > 100.0) {

            throw new RuntimeException(
                    "Progress percentage must be between 0 and 100"
            );
        }

        LessonProgress progress =
                lessonProgressRepository
                        .findByUserIdAndLessonId(
                                userId,
                                lessonId
                        )
                        .orElseGet(() ->
                                createProgress(
                                        userId,
                                        lessonId
                                )
                        );

        progress.setProgressPercentage(
                progressPercentage
        );

        // Automatically complete at 100%
        if (progressPercentage >= 100.0) {

            progress.setProgressPercentage(100.0);
            progress.setCompleted(true);

        } else {

            progress.setCompleted(false);
        }

        LessonProgress updatedProgress =
                lessonProgressRepository.save(progress);

        return mapToResponse(updatedProgress);
    }


    // =========================================================
    // COMPLETE LESSON
    // =========================================================

    public LessonProgressResponse completeLesson(
            Long userId,
            Long lessonId
    ) {

        LessonProgress progress =
                lessonProgressRepository
                        .findByUserIdAndLessonId(
                                userId,
                                lessonId
                        )
                        .orElseGet(() ->
                                createProgress(
                                        userId,
                                        lessonId
                                )
                        );

        progress.setProgressPercentage(100.0);
        progress.setCompleted(true);

        LessonProgress completedProgress =
                lessonProgressRepository.save(progress);

        return mapToResponse(completedProgress);
    }


    // =========================================================
    // GET SINGLE LESSON PROGRESS
    // =========================================================

    public LessonProgressResponse getProgress(
            Long userId,
            Long lessonId
    ) {

        LessonProgress progress =
                lessonProgressRepository
                        .findByUserIdAndLessonId(
                                userId,
                                lessonId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Lesson progress not found"
                                )
                        );

        return mapToResponse(progress);
    }


    // =========================================================
    // GET ALL USER LESSON PROGRESS
    // =========================================================

    public List<LessonProgressResponse> getUserProgress(
            Long userId
    ) {

        if (!userRepository.existsById(userId)) {

            throw new RuntimeException(
                    "User not found with id: " + userId
            );
        }

        return lessonProgressRepository
                .findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }


    // =========================================================
    // RESET LESSON PROGRESS
    // =========================================================

    public LessonProgressResponse resetProgress(
            Long userId,
            Long lessonId
    ) {

        LessonProgress progress =
                lessonProgressRepository
                        .findByUserIdAndLessonId(
                                userId,
                                lessonId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Lesson progress not found"
                                )
                        );

        progress.setProgressPercentage(0.0);
        progress.setCompleted(false);

        LessonProgress resetProgress =
                lessonProgressRepository.save(progress);

        return mapToResponse(resetProgress);
    }


    // =========================================================
    // DELETE PROGRESS
    // =========================================================

    public void deleteProgress(
            Long userId,
            Long lessonId
    ) {

        LessonProgress progress =
                lessonProgressRepository
                        .findByUserIdAndLessonId(
                                userId,
                                lessonId
                        )
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Lesson progress not found"
                                )
                        );

        lessonProgressRepository.delete(progress);
    }


    // =========================================================
    // INTERNAL CREATE PROGRESS
    // =========================================================

    private LessonProgress createProgress(
            Long userId,
            Long lessonId
    ) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found with id: " + userId
                        )
                );

        Lesson lesson = lessonRepository.findById(lessonId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Lesson not found with id: " + lessonId
                        )
                );

        LessonProgress progress =
                new LessonProgress();

        progress.setUser(user);
        progress.setLesson(lesson);
        progress.setProgressPercentage(0.0);
        progress.setCompleted(false);

        return progress;
    }


    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private LessonProgressResponse mapToResponse(
            LessonProgress progress
    ) {

        return new LessonProgressResponse(
                progress.getId(),
                progress.getLesson().getId(),
                progress.getUser().getId(),
                progress.isCompleted(),
                progress.getProgressPercentage()
        );
    }
}