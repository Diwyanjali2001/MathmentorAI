package com.mathmentor.aibackend.entity;

import com.mathmentor.aibackend.enums.QuizType;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "quiz_attempts")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class QuizAttempt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Percentage score
    private Double score;

    // Total possible marks
    private Integer totalMarks;

    private LocalDateTime attemptedAt;

    // ---------------------------------------------------------
    // Normal quiz
    // ---------------------------------------------------------

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "quiz_id")
    private Quiz quiz;

    // ---------------------------------------------------------
    // Identifies normal/mixed/practice/assessment attempt
    // ---------------------------------------------------------

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private QuizType quizType;

    // ---------------------------------------------------------
    // Student
    // ---------------------------------------------------------

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // ---------------------------------------------------------
    // Answers
    // ---------------------------------------------------------

    @OneToMany(
            mappedBy = "attempt",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<QuizAnswer> answers =
            new ArrayList<>();
}