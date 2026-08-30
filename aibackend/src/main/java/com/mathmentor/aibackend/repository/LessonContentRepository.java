package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.LessonContent;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LessonContentRepository
        extends JpaRepository<LessonContent, Long> {

    List<LessonContent> findByLessonIdOrderByContentOrderAsc(
            Long lessonId
    );
}