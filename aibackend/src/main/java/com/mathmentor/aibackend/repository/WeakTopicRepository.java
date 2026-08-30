package com.mathmentor.aibackend.repository;

import com.mathmentor.aibackend.entity.WeakTopic;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WeakTopicRepository
        extends JpaRepository<WeakTopic, Long> {
}