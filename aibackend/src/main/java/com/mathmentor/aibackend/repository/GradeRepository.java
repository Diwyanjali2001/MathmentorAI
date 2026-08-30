package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.Grade;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GradeRepository extends JpaRepository<Grade, Long> {

    boolean existsByGradeNumber(int gradeNumber);
}