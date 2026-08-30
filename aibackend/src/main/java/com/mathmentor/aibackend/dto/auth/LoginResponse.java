package com.mathmentor.aibackend.dto.auth;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LoginResponse {

    private String token;
    private String message;
    private Long userId;
    private String email;
    private String role;
}