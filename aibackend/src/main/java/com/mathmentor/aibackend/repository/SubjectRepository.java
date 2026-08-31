package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.Subject;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {

    Optional<Subject> findByNameAndGradeId(
            String name,
            Long gradeId
    );

}