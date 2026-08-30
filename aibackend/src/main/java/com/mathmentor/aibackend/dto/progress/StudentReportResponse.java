package com.mathmentor.aibackend.dto.progress;

import com.mathmentor.aibackend.dto.lesson.LessonProgressResponse;
import com.mathmentor.aibackend.dto.quiz.QuizAttemptResponse;
import com.mathmentor.aibackend.dto.weaktopic.WeakTopicResponse;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StudentReportResponse {

    private Long userId;

    private String studentName;

    private String email;

    private Integer completedLessons;

    private Integer totalLessons;

    private Integer completedQuizzes;

    private Integer totalQuizzes;

    private Double averageScore;

    private Double overallProgress;

    private Integer weakTopicCount;

    private String performanceLevel;

    private List<WeakTopicResponse> weakTopics;

    private List<QuizAttemptResponse> quizHistory;

    private List<LessonProgressResponse> lessonHistory;
}