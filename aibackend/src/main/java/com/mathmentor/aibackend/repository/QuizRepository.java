package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.Quiz;
import com.mathmentor.aibackend.enums.DifficultyLevel;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuizRepository
        extends JpaRepository<Quiz, Long> {

    List<Quiz> findBySubtopicId(
            Long subtopicId
    );

    List<Quiz> findByDifficultyLevel(
            DifficultyLevel difficultyLevel
    );

    List<Quiz> findBySubtopicIdAndDifficultyLevel(
            Long subtopicId,
            DifficultyLevel difficultyLevel
    );
}