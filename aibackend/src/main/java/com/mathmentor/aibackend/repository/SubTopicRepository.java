package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.Subtopic;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SubTopicRepository extends JpaRepository<Subtopic, Long> {

    Optional<Subtopic> findByName(String name);

}