package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LessonRepository extends JpaRepository<Lesson, Long> {

    List<Lesson> findBySubtopicId(Long subtopicId);
}