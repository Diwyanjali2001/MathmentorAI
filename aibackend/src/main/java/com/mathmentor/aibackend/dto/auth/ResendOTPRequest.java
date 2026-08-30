package com.mathmentor.aibackend.dto.auth;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ResendOTPRequest {

    private String email;
}