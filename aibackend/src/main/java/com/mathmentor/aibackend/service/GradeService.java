package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.grade.GradeResponse;
import com.mathmentor.aibackend.entity.Grade;
import com.mathmentor.aibackend.repository.GradeRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GradeService {

    private final GradeRepository gradeRepository;

    // =========================================================
    // CREATE GRADE
    // =========================================================

    public GradeResponse createGrade(
            Integer gradeNumber,
            String name
    ) {

        Grade grade = new Grade();

        grade.setGradeNumber(gradeNumber);
        grade.setName(name);

        Grade savedGrade = gradeRepository.save(grade);

        return mapToResponse(savedGrade);
    }

    // =========================================================
    // GET GRADE BY ID
    // =========================================================

    public GradeResponse getGradeById(Long gradeId) {

        Grade grade = gradeRepository.findById(gradeId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Grade not found with id: " + gradeId
                        )
                );

        return mapToResponse(grade);
    }

    // =========================================================
    // GET ALL GRADES
    // =========================================================

    public List<GradeResponse> getAllGrades() {

        return gradeRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // =========================================================
    // UPDATE GRADE
    // =========================================================

    public GradeResponse updateGrade(
            Long gradeId,
            Integer gradeNumber,
            String name
    ) {

        Grade grade = gradeRepository.findById(gradeId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Grade not found with id: " + gradeId
                        )
                );

        grade.setGradeNumber(gradeNumber);
        grade.setName(name);

        Grade updatedGrade = gradeRepository.save(grade);

        return mapToResponse(updatedGrade);
    }

    // =========================================================
    // DELETE GRADE
    // =========================================================

    public void deleteGrade(Long gradeId) {

        Grade grade = gradeRepository.findById(gradeId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Grade not found with id: " + gradeId
                        )
                );

        gradeRepository.delete(grade);
    }

    // =========================================================
    // CHECK GRADE EXISTS
    // =========================================================

    public boolean gradeExists(Long gradeId) {

        return gradeRepository.existsById(gradeId);
    }

    // =========================================================
    // MAP ENTITY -> DTO
    // =========================================================

    private GradeResponse mapToResponse(Grade grade) {

        return new GradeResponse(
                grade.getId(),
                grade.getName()
        );
    }
}