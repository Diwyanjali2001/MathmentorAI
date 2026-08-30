package com.mathmentor.aibackend.controller;

import com.mathmentor.aibackend.dto.grade.GradeResponse;
import com.mathmentor.aibackend.service.GradeService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/grades")
@RequiredArgsConstructor
public class GradeController {

    private final GradeService gradeService;


    // =========================================================
    // CREATE GRADE
    // =========================================================
    //
    // POST /api/grades
    //
    // Example:
    // {
    //     "gradeNumber": 6,
    //     "name": "Grade 6"
    // }
    //
    // =========================================================

    @PostMapping
    public ResponseEntity<GradeResponse> createGrade(
            @RequestParam Integer gradeNumber,
            @RequestParam String name
    ) {

        GradeResponse response =
                gradeService.createGrade(
                        gradeNumber,
                        name
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // =========================================================
    // GET ALL GRADES
    // =========================================================
    //
    // GET /api/grades
    //
    // =========================================================

    @GetMapping
    public ResponseEntity<List<GradeResponse>> getAllGrades() {

        List<GradeResponse> grades =
                gradeService.getAllGrades();

        return ResponseEntity.ok(
                grades
        );
    }


    // =========================================================
    // GET GRADE BY ID
    // =========================================================
    //
    // GET /api/grades/{gradeId}
    //
    // =========================================================

    @GetMapping("/{gradeId}")
    public ResponseEntity<GradeResponse> getGradeById(
            @PathVariable Long gradeId
    ) {

        GradeResponse response =
                gradeService.getGradeById(
                        gradeId
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // UPDATE GRADE
    // =========================================================
    //
    // PUT /api/grades/{gradeId}
    //
    // =========================================================

    @PutMapping("/{gradeId}")
    public ResponseEntity<GradeResponse> updateGrade(
            @PathVariable Long gradeId,
            @RequestParam Integer gradeNumber,
            @RequestParam String name
    ) {

        GradeResponse response =
                gradeService.updateGrade(
                        gradeId,
                        gradeNumber,
                        name
                );

        return ResponseEntity.ok(
                response
        );
    }


    // =========================================================
    // DELETE GRADE
    // =========================================================
    //
    // DELETE /api/grades/{gradeId}
    //
    // =========================================================

    @DeleteMapping("/{gradeId}")
    public ResponseEntity<String> deleteGrade(
            @PathVariable Long gradeId
    ) {

        gradeService.deleteGrade(
                gradeId
        );

        return ResponseEntity.ok(
                "Grade deleted successfully."
        );
    }


    // =========================================================
    // CHECK GRADE EXISTS
    // =========================================================
    //
    // GET /api/grades/{gradeId}/exists
    //
    // =========================================================

    @GetMapping("/{gradeId}/exists")
    public ResponseEntity<Boolean> gradeExists(
            @PathVariable Long gradeId
    ) {

        return ResponseEntity.ok(
                gradeService.gradeExists(
                        gradeId
                )
        );
    }
}