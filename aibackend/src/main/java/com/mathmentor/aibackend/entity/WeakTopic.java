package com.mathmentor.aibackend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "weak_topics")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WeakTopic {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double score;

    private String weaknessLevel;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "topic_id", nullable = false)
    private Topic topic;

    @ManyToOne
    @JoinColumn(name = "subtopic_id")
    private Subtopic subtopic;
}