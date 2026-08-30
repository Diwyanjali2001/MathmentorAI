package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.QuizAttempt;
import com.mathmentor.aibackend.enums.QuizType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuizAttemptRepository
        extends JpaRepository<QuizAttempt, Long> {

    List<QuizAttempt> findByUserId(Long userId);

    List<QuizAttempt> findByQuizId(Long quizId);

    List<QuizAttempt> findByUserIdAndQuizId(
            Long userId,
            Long quizId
    );

    List<QuizAttempt> findByUserIdAndQuizType(
            Long userId,
            QuizType quizType
    );
}