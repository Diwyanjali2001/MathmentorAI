package com.mathmentor.aibackend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.List;


@Entity
@Table(name = "grades")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Grade {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Integer gradeNumber;

    @Column(nullable = false)
    private String name;

    @OneToMany(mappedBy = "grade")
    private List<User> students;

    @OneToMany(mappedBy = "grade")
    private List<Subject> subjects;
}