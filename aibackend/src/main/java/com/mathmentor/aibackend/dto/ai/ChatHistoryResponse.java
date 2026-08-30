package com.mathmentor.aibackend.dto.ai;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatHistoryResponse {

    private Long id;

    private Long userId;

    private String userMessage;

    private String aiResponse;

    private LocalDateTime createdAt;
}