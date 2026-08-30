package com.mathmentor.aibackend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "progress")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Progress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ---------------------------------------------------------
    // Student
    // ---------------------------------------------------------

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    // ---------------------------------------------------------
    // Progress statistics
    // ---------------------------------------------------------

    @Column(nullable = false)
    private Integer completedLessons = 0;

    @Column(nullable = false)
    private Integer completedQuizzes = 0;

    @Column(nullable = false)
    private Double averageScore = 0.0;

    /*
     * Overall lesson progress percentage.
     *
     * Example:
     * 66.67%
     */
    @Column(nullable = false)
    private Double overallProgress = 0.0;
}