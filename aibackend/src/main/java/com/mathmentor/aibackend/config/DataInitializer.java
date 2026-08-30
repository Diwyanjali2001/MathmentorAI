package com.mathmentor.aibackend.config;

import com.mathmentor.aibackend.entity.Grade;
import com.mathmentor.aibackend.repository.GradeRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final GradeRepository gradeRepository;

    @Override
    public void run(String... args) {

        createGrade(6);
        createGrade(7);
        createGrade(8);
        createGrade(9);
        createGrade(10);
        createGrade(11);
    }

    private void createGrade(int gradeNumber) {

        if (!gradeRepository.existsByGradeNumber(gradeNumber)) {

            Grade grade = new Grade();

            grade.setGradeNumber(gradeNumber);
            grade.setName("Grade " + gradeNumber);

            gradeRepository.save(grade);
        }
    }
}