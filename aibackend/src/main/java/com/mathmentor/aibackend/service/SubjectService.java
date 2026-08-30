package com.mathmentor.aibackend.service;

import com.mathmentor.aibackend.dto.subject.SubjectRequest;
import com.mathmentor.aibackend.dto.subject.SubjectResponse;
import com.mathmentor.aibackend.entity.Grade;
import com.mathmentor.aibackend.entity.Subject;
import com.mathmentor.aibackend.repository.GradeRepository;
import com.mathmentor.aibackend.repository.SubjectRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubjectService {

    private final SubjectRepository subjectRepository;
    private final GradeRepository gradeRepository;

    // =========================================================
    // CREATE SUBJECT
    // =========================================================

    public SubjectResponse createSubject(SubjectRequest request) {

        Grade grade = gradeRepository
                .findById(request.getGradeId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Grade not found with id: "
                                        + request.getGradeId()
                        )
                );

        Subject subject = new Subject();

        subject.setName(request.getName());
        subject.setGrade(grade);

        Subject savedSubject = subjectRepository.save(subject);

        return mapToResponse(savedSubject);
    }

    // =========================================================
    // GET SUBJECT BY ID
    // =========================================================

    public SubjectResponse getSubjectById(Long subjectId) {

        Subject subject = subjectRepository
                .findById(subjectId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subject not found with id: "
                                        + subjectId
                        )
                );

        return mapToResponse(subject);
    }

    // =========================================================
    // GET ALL SUBJECTS
    // =========================================================

    public List<SubjectResponse> getAllSubjects() {

        return subjectRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // =========================================================
    // GET SUBJECTS BY GRADE
    // =========================================================

    public List<SubjectResponse> getSubjectsByGrade(Long gradeId) {

        Grade grade = gradeRepository
                .findById(gradeId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Grade not found with id: " + gradeId
                        )
                );

        return grade.getSubjects()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // =========================================================
    // UPDATE SUBJECT
    // =========================================================

    public SubjectResponse updateSubject(
            Long subjectId,
            SubjectRequest request
    ) {

        Subject subject = subjectRepository
                .findById(subjectId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subject not found with id: "
                                        + subjectId
                        )
                );

        Grade grade = gradeRepository
                .findById(request.getGradeId())
                .orElseThrow(() ->
                        new RuntimeException(
                                "Grade not found with id: "
                                        + request.getGradeId()
                        )
                );

        subject.setName(request.getName());
        subject.setGrade(grade);

        Subject updatedSubject =
                subjectRepository.save(subject);

        return mapToResponse(updatedSubject);
    }

    // =========================================================
    // DELETE SUBJECT
    // =========================================================

    public void deleteSubject(Long subjectId) {

        Subject subject = subjectRepository
                .findById(subjectId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Subject not found with id: "
                                        + subjectId
                        )
                );

        subjectRepository.delete(subject);
    }

    // =========================================================
    // CHECK SUBJECT EXISTS
    // =========================================================

    public boolean subjectExists(Long subjectId) {

        return subjectRepository.existsById(subjectId);
    }

    // =========================================================
    // ENTITY -> RESPONSE DTO
    // =========================================================

    private SubjectResponse mapToResponse(Subject subject) {

        Grade grade = subject.getGrade();

        return new SubjectResponse(
                subject.getId(),
                subject.getName(),
                grade.getId(),
                grade.getName()
        );
    }
}