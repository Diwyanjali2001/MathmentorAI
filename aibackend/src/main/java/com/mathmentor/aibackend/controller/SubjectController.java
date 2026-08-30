package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.subject.SubjectRequest;
import com.mathmentor.aibackend.dto.subject.SubjectResponse;
import com.mathmentor.aibackend.service.SubjectService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
@RequiredArgsConstructor
public class SubjectController {

    private final SubjectService subjectService;


    // =========================================================
    // CREATE SUBJECT
    // =========================================================
    //
    // POST /api/subjects
    //
    // Request body:
    //
    // {
    //     "name": "Mathematics",
    //     "gradeId": 1
    // }
    //
    // =========================================================

    @PostMapping
    public ResponseEntity<SubjectResponse> createSubject(
            @RequestBody SubjectRequest request
    ) {

        SubjectResponse response =
                subjectService.createSubject(
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GET ALL SUBJECTS
    // =========================================================
    //
    // GET /api/subjects
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<SubjectResponse>> getAllSubjects() {

        List<SubjectResponse> subjects =
                subjectService.getAllSubjects();

        return ResponseEntity.ok(
                subjects
        );
    }


    // =========================================================
    // GET SUBJECT BY ID
    // =========================================================
    //
    // GET /api/subjects/{subjectId}
    //
    // =========================================================

    @GetMapping("/{subjectId}")
    public ResponseEntity<SubjectResponse> getSubjectById(
            @PathVariable Long subjectId
    ) {

        SubjectResponse response =
                subjectService.getSubjectById(
                        subjectId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // GET SUBJECTS BY GRADE
    // =========================================================
    //
    // GET /api/subjects/grade/{gradeId}
    //
    // Example:
    //
    // GET /api/subjects/grade/1
    //
    // =========================================================

    @GetMapping("/grade/{gradeId}")
    public ResponseEntity<List<SubjectResponse>>
    getSubjectsByGrade(
            @PathVariable Long gradeId
    ) {

        List<SubjectResponse> subjects =
                subjectService.getSubjectsByGrade(
                        gradeId
                );

        return ResponseEntity.ok(
                subjects
        );
    }


    // =========================================================
    // UPDATE SUBJECT
    // =========================================================
    //
    // PUT /api/subjects/{subjectId}
    //
    // Request body:
    //
    // {
    //     "name": "Mathematics",
    //     "gradeId": 2
    // }
    //
    // =========================================================

    @PutMapping("/{subjectId}")
    public ResponseEntity<SubjectResponse> updateSubject(
            @PathVariable Long subjectId,
            @RequestBody SubjectRequest request
    ) {

        SubjectResponse response =
                subjectService.updateSubject(
                        subjectId,
                        request
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DELETE SUBJECT
    // =========================================================
    //
    // DELETE /api/subjects/{subjectId}
    //
    // =========================================================

    @DeleteMapping("/{subjectId}")
    public ResponseEntity<String> deleteSubject(
            @PathVariable Long subjectId
    ) {

        subjectService.deleteSubject(
                subjectId
        );

        return ResponseEntity.ok(
                "Subject deleted successfully."
        );
    }


    // =========================================================
    // CHECK SUBJECT EXISTS
    // =========================================================
    //
    // GET /api/subjects/{subjectId}/exists
    //
    // =========================================================

    @GetMapping("/{subjectId}/exists")
    public ResponseEntity<Boolean> subjectExists(
            @PathVariable Long subjectId
    ) {

        boolean exists =
                subjectService.subjectExists(
                        subjectId
                );

        return ResponseEntity.ok(
                exists
        );
    }
}