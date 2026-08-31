package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.Topic;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TopicRepository extends JpaRepository<Topic, Long> {

    Optional<Topic> findByNameAndSubjectId(
            String name,
            Long subjectId
    );

}